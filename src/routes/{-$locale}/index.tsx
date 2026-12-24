import { createFileRoute } from "@tanstack/react-router";
import Home from "@/compositions/home/Home";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import { translations } from "@/translations";

export const Route = createFileRoute("/{-$locale}/")({
	head: ({ params }) => {
		const locale = params.locale === "sl" ? "sl" : "en";
		const t = translations[locale];
		const title = `${t.pages.home} · Nejc Sevčnikar`;

		return {
			meta: [
				{ title },
				{ name: "description", content: t.home.hero.lead },
				{ property: "og:title", content: title },
				{ property: "og:description", content: t.home.hero.lead },
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: t.home.hero.lead },
			],
		};
	},
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<Home />
		</BasicLayout>
	);
}
