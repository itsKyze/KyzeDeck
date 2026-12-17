import { env } from "../../../server/env";
import { LandingBody } from "../../components/LandingBody";
import { org, seo } from "../../seo";
import landingCss from "../../styles/landing.css?url";
import type { Route } from "./+types/home";

export const loader = () => ({ origin: env.publicUrl });

export const links: Route.LinksFunction = () => [{ rel: "stylesheet", href: landingCss }];

export function meta({ loaderData: data }: Route.MetaArgs) {
	const origin = data?.origin ?? "";
	const description =
		"Turn an old Android phone, a tablet or a Nest Hub into keys, sliders and live widgets for your PC. Free and open source for Windows, Linux and macOS.";
	return seo({
		title: "KyzeDeck: PC Control Deck for Phones, Tablets and Nest Hub",
		description,
		origin,
		path: "/",
		jsonLd: [
			{ "@context": "https://schema.org", ...org(origin) },
			{
				"@context": "https://schema.org",
				"@type": "SoftwareApplication",
				name: "KyzeDeck",
				description,
				url: `${origin}/`,
				applicationCategory: "UtilitiesApplication",
				operatingSystem: "Windows, Linux, macOS",
				isAccessibleForFree: true,
				offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
				downloadUrl: "https://github.com/itsKyze/KyzeDeck/releases/latest",
				codeRepository: "https://github.com/itsKyze/KyzeDeck",
				license: "https://github.com/itsKyze/KyzeDeck/blob/main/LICENSE",
				image: `${origin}/home/hero.webp`,
				screenshot: `${origin}/home/editor.webp`,
			},
			{
				"@context": "https://schema.org",
				"@type": "SoftwareApplication",
				name: "KyzeDeck Companion",
				description: "Turns an Android phone or tablet into a KyzeDeck screen. Pairs over Wi-Fi with the KyzeDeck app on your PC.",
				url: `${origin}/docs/android`,
				applicationCategory: "UtilitiesApplication",
				operatingSystem: "Android 8.0 or later",
				isAccessibleForFree: true,
				offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
				downloadUrl: `${origin}/download#android-companion`,
			},
			{
				"@context": "https://schema.org",
				"@type": "WebSite",
				name: "KyzeDeck",
				url: `${origin}/`,
				potentialAction: { "@type": "SearchAction", target: `${origin}/extensions?q={search_term_string}`, "query-input": "required name=search_term_string" },
			},
		],
	});
}

export default function Home() {
	return <LandingBody />;
}
