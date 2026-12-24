import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import NotFound from "@/compositions/shared/not-found/NotFound";
import { useTranslation } from "@/hooks/useTranslation";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import { en } from "@/translations/en";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{ name: "viewport", content: "width=device-width, initial-scale=1" },
			{ title: "Nejc Sevčnikar" },
			{ name: "description", content: en.home.hero.lead },
			{ property: "og:title", content: "Nejc Sevčnikar" },
			{ property: "og:description", content: en.home.hero.lead },
			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: "Nejc Sevčnikar" },
			{ name: "twitter:card", content: "summary" },
			{ name: "twitter:title", content: "Nejc Sevčnikar" },
			{ name: "twitter:description", content: en.home.hero.lead },
		],
		links: [
			{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
			{ rel: "preconnect", href: "https://fonts.googleapis.com" },
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap",
			},
			{ rel: "stylesheet", href: appCss },
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: () => (
		<BasicLayout>
			<NotFound />
		</BasicLayout>
	),
});

function RootDocument({ children }: { children: React.ReactNode }) {
	const { locale } = useTranslation();

	return (
		<html lang={locale === "sl" ? "sl" : "en"}>
			<head>
				<HeadContent />
			</head>
			<body>
				{children}
				<Scripts />
			</body>
		</html>
	);
}
