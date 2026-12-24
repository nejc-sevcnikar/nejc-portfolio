import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/compositions/contact/Contact";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import { translations } from "@/translations";

export const Route = createFileRoute("/{-$locale}/contact")({
	head: ({ params }) => {
		const locale = params.locale === "sl" ? "sl" : "en";
		const t = translations[locale];
		const title = `${t.pages.contact} · Nejc Sevčnikar`;

		return {
			meta: [
				{ title },
				{ name: "description", content: t.contact.intro.lead },
				{ property: "og:title", content: title },
				{ property: "og:description", content: t.contact.intro.lead },
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: t.contact.intro.lead },
			],
		};
	},
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<Contact />
		</BasicLayout>
	);
}
