import { createFileRoute } from "@tanstack/react-router";
import Experience from "@/compositions/experience/Experience";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import { translations } from "@/translations";

export const Route = createFileRoute("/{-$locale}/experience")({
	head: ({ params }) => {
		const locale = params.locale === "sl" ? "sl" : "en";
		const t = translations[locale];
		const title = `${t.pages.experience} · Nejc Sevčnikar`;

		return {
			meta: [
				{ title },
				{ name: "description", content: t.experience.hero.lead },
				{ property: "og:title", content: title },
				{ property: "og:description", content: t.experience.hero.lead },
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: t.experience.hero.lead },
			],
		};
	},
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<Experience />
		</BasicLayout>
	);
}
