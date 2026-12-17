# KyzeDeck Server: the same engine as the desktop app, without a screen, for a home lab running day and night.
# Build: docker build -t kyzedeck-server .
# Run:   docker compose -f packaging/docker/compose.yaml up -d   (see docs/SERVER.md)

FROM node:22-slim AS web
WORKDIR /src/web
RUN corepack enable && corepack prepare pnpm@10 --activate
COPY web/package.json web/pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY web/ ./
RUN pnpm build

FROM python:3.12-slim AS app
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    KYZEDECK_MODE=server \
    KYZEDECK_DATA=/data \
    KYZEDECK_PORT=8770 \
    KYZEDECK_TLS_PORT=8771
WORKDIR /app
COPY server/requirements.txt server/requirements.txt
RUN apt-get update && apt-get install -y --no-install-recommends gcc libc6-dev \
    && pip install -r server/requirements.txt \
    && apt-get purge -y --auto-remove gcc libc6-dev && rm -rf /var/lib/apt/lists/*
COPY server/ server/
COPY plugins/ plugins/
COPY desktop/src-tauri/tauri.conf.json desktop/src-tauri/tauri.conf.json
COPY --from=web /src/web/dist web/dist
RUN useradd --system --uid 1000 --home-dir /data --shell /usr/sbin/nologin kyzedeck \
    && mkdir -p /data && chown kyzedeck:kyzedeck /data
USER kyzedeck
VOLUME ["/data"]
EXPOSE 8770 8771
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD python -c "import os, urllib.request; urllib.request.urlopen(f\"http://127.0.0.1:{os.environ.get('KYZEDECK_PORT', '8770')}/healthz\", timeout=4)" || exit 1
STOPSIGNAL SIGTERM
WORKDIR /app/server
ENTRYPOINT ["python", "-m", "kyzedeck", "--server"]
