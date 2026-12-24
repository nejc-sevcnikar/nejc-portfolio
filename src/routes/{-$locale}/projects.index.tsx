import { createFileRoute } from "@tanstack/react-router";
import Projects from "@/compositions/projects/Projects";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import { translations } from "@/translations";

export const Route = createFileRoute("/{-$locale}/projects/")({
	head: ({ params }) => {
		const locale = params.locale === "sl" ? "sl" : "en";
		const t = translations[locale];
		const title = `${t.pages.projects} · Nejc Sevčnikar`;

		return {
			meta: [
				{ title },
				{ name: "description", content: t.projects.hero.lead },
				{ property: "og:title", content: title },
				{ property: "og:description", content: t.projects.hero.lead },
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: t.projects.hero.lead },
			],
		};
	},
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<Projects />
		</BasicLayout>
	);
}
