import { createFileRoute, notFound } from "@tanstack/react-router";
import ProjectDetail from "@/compositions/projects/project-detail/ProjectDetail";
import NotFound from "@/compositions/shared/not-found/NotFound";
import { projects } from "@/data/projects";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import { translations } from "@/translations";

export const Route = createFileRoute("/{-$locale}/projects/$slug")({
	loader: ({ params }) => {
		const project = projects.find((item) => item.id === params.slug);
		if (!project) {
			throw notFound();
		}
		return project;
	},
	head: ({ loaderData, params }) => {
		const locale = params.locale === "sl" ? "sl" : "en";
		const title = `${loaderData?.name ?? translations[locale].notFound.title} · Nejc Sevčnikar`;
		const description =
			loaderData?.summary[locale] ?? translations[locale].notFound.lead;

		return {
			meta: [
				{ title },
				{ name: "description", content: description },
				{ property: "og:title", content: title },
				{ property: "og:description", content: description },
				{ name: "twitter:title", content: title },
				{ name: "twitter:description", content: description },
			],
		};
	},
	component: RouteComponent,
	notFoundComponent: () => (
		<BasicLayout>
			<NotFound />
		</BasicLayout>
	),
});

function RouteComponent() {
	const project = Route.useLoaderData();
	return (
		<BasicLayout>
			<ProjectDetail project={project} />
		</BasicLayout>
	);
}
