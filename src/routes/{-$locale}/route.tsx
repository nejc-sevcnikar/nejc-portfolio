import { createFileRoute, notFound } from "@tanstack/react-router";
import NotFound from "@/compositions/shared/not-found/NotFound";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import { translations } from "@/translations";

export const Route = createFileRoute("/{-$locale}")({
	beforeLoad: ({ params }) => {
		if (params.locale && params.locale !== "sl") {
			throw notFound();
		}
	},
	head: ({ params }) => {
		const locale = params.locale === "sl" ? "sl" : "en";
		const t = translations[locale];
		const title = `${t.notFound.title} · Nejc Sevčnikar`;

		return {
			meta: [
				{ title },
				{ name: "description", content: t.notFound.lead },
				{ property: "og:title", content: title },
				{ property: "og:description", content: t.notFound.lead },
				{
					property: "og:locale",
					content: locale === "sl" ? "sl_SI" : "en_US",
				},
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: t.notFound.lead },
			],
		};
	},
	notFoundComponent: () => (
		<BasicLayout>
			<NotFound />
		</BasicLayout>
	),
});
