import { kyzedeck } from "../../../server/kyzedeck";

export async function loader() {
	const { downloads } = await kyzedeck();
	const message = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(downloads).toLowerCase();
	return Response.json({ schemaVersion: 1, label: "downloads", message, color: "brightgreen" }, { headers: { "cache-control": "public, max-age=3600" } });
}
