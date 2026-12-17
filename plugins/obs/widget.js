const { t, studio } = window.KyzeDeck;

studio.register("obs", {
  monitor: true,
  off: (s) => s?.status === "auth"
    ? { title: t("obs.password_refused"), hint: t("obs.check_the_password") }
    : { title: t("obs.not_connected"), hint: t("obs.not_connected_hint") },
  feed: () => ({ icon: "list", title: t("obs.nothing_yet"), hint: t("obs.nothing_yet_hint") }),
});
