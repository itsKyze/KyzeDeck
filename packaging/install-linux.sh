#!/bin/sh
# Installs KyzeDeck, built from this repository, into ~/.local for the current user, without root.
# Requires: python packaging/build.py, then cargo tauri build (or --bundles deb) in desktop/src-tauri.
# --udev also installs the udev rule (SteelSeries headsets over hidraw, /dev/uinput), with sudo.
# --uninstall removes the app (settings stay in ~/.local/share/com.kyze.kyzedeck.desktop).
set -eu

repo=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
prefix=${PREFIX:-$HOME/.local}
binary="$repo/desktop/src-tauri/target/release/kyzedeck"
server="$repo/desktop/src-tauri/resources/server"
rules="$repo/packaging/linux/70-kyzedeck.rules"

stop_running() {
    if pgrep -x kyzedeck >/dev/null 2>&1; then
        echo "Stopping the running KyzeDeck"
        pkill -x kyzedeck || true
        sleep 2
        pkill -x kyzedeck-server || true
    fi
}

if [ "${1:-}" = "--uninstall" ]; then
    stop_running
    rm -rf "$prefix/lib/KyzeDeck" "$prefix/bin/kyzedeck" "$prefix/share/applications/kyzedeck.desktop" \
        "$prefix/share/icons/hicolor/128x128/apps/kyzedeck.png" "$prefix/share/icons/hicolor/scalable/apps/kyzedeck.svg" \
        "$HOME/.config/autostart/KyzeDeck.desktop"
    echo "KyzeDeck removed."
    exit 0
fi

[ -x "$binary" ] || { echo "Missing $binary: run cargo tauri build in desktop/src-tauri." >&2; exit 1; }
[ -x "$server/kyzedeck-server" ] || { echo "Missing $server: run python packaging/build.py." >&2; exit 1; }

stop_running
mkdir -p "$prefix/bin" "$prefix/lib/KyzeDeck" "$prefix/share/applications" "$prefix/share/icons/hicolor/128x128/apps" \
    "$prefix/share/icons/hicolor/scalable/apps"
rm -rf "$prefix/lib/KyzeDeck/server"
cp -a "$server" "$prefix/lib/KyzeDeck/server"
install -m 755 "$binary" "$prefix/bin/kyzedeck"
install -m 644 "$repo/desktop/src-tauri/icons/128x128.png" "$prefix/share/icons/hicolor/128x128/apps/kyzedeck.png"
install -m 644 "$repo/docs/media/logo.svg" "$prefix/share/icons/hicolor/scalable/apps/kyzedeck.svg"
cat > "$prefix/share/applications/kyzedeck.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=KyzeDeck
Comment=A touch control deck for your PC, on a Nest Hub or in any browser
Comment[fr]=Un Stream Deck tactile pour le PC, sur un Nest Hub ou dans un navigateur
Exec=$prefix/bin/kyzedeck
Icon=$prefix/share/icons/hicolor/scalable/apps/kyzedeck.svg
Terminal=false
Categories=Utility;
StartupWMClass=kyzedeck
EOF
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database -q "$prefix/share/applications" || true
command -v gtk-update-icon-cache >/dev/null 2>&1 && gtk-update-icon-cache -q -t -f "$prefix/share/icons/hicolor" || true

if [ "${1:-}" = "--udev" ]; then
    sudo install -m 644 "$rules" /etc/udev/rules.d/70-kyzedeck.rules
    sudo udevadm control --reload-rules
    sudo udevadm trigger --subsystem-match=hidraw --subsystem-match=misc
    echo "udev rule installed."
fi

echo "KyzeDeck installed in $prefix. Start it from the application menu, or with: $prefix/bin/kyzedeck"
case ":$PATH:" in *":$prefix/bin:"*) ;; *) echo "Note: $prefix/bin is not in your PATH." ;; esac
