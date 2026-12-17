const read = (name: string, fallback = "") => process.env[name]?.trim() || fallback;

export const env = {
	databaseUrl: read("DATABASE_URL"),
	publicUrl: read("PUBLIC_URL", "http://localhost:5173").replace(/\/+$/, ""),
	github: { id: read("GITHUB_CLIENT_ID"), secret: read("GITHUB_CLIENT_SECRET") },
	discord: { id: read("DISCORD_CLIENT_ID"), secret: read("DISCORD_CLIENT_SECRET") },
	admins: read("ADMINS")
		.split(",")
		.map((s) => s.trim())
		.filter(Boolean),
	githubToken: read("GITHUB_TOKEN"),
	gitlabToken: read("GITLAB_TOKEN"),
	rybbitHost: read("RYBBIT_HOST").replace(/\/+$/, ""),
	rybbitSiteId: read("RYBBIT_SITE_ID"),
	rybbitApiKey: read("RYBBIT_API_KEY"),
	imgurClientId: read("IMGUR_CLIENT_ID"),
	kyzedeckRepo: read("KYZEDECK_REPO", "itsKyze/KyzeDeck"),
	breaksUrl: read("BREAKS_URL", "https://raw.githubusercontent.com/itsKyze/KyzeDeck/main/docs/plugin-api-breaks.json"),
	contactEmail: read("CONTACT_EMAIL"),
	operator: read("OPERATOR_NAME", "the KyzeDeck maintainer"),
	syncMinutes: Number(read("SYNC_MINUTES", "30")) || 30,
	production: process.env.NODE_ENV === "production",
};
