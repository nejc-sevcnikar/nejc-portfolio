import { createFileRoute } from "@tanstack/react-router";
import About from "@/compositions/about/About";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import { translations } from "@/translations";

export const Route = createFileRoute("/{-$locale}/about")({
	head: ({ params }) => {
		const locale = params.locale === "sl" ? "sl" : "en";
		const t = translations[locale];
		const title = `${t.pages.about} · Nejc Sevčnikar`;

		return {
			meta: [
				{ title },
				{ name: "description", content: t.about.intro.paragraph1 },
				{ property: "og:title", content: title },
				{ property: "og:description", content: t.about.intro.paragraph1 },
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: t.about.intro.paragraph1 },
			],
		};
	},
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<About />
		</BasicLayout>
	);
}
