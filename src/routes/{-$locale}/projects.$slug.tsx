import { createFileRoute, notFound } from "@tanstack/react-router";
import { Text } from "@/components/text/Text";
import ProjectDetail from "@/compositions/projects/project-detail/ProjectDetail";
import { projects } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";

export const Route = createFileRoute("/{-$locale}/projects/$slug")({
	loader: ({ params }) => {
		const project = projects.find((item) => item.slug === params.slug);
		if (!project) {
			throw notFound();
		}
		return project;
	},
	component: RouteComponent,
	notFoundComponent: NotFoundComponent,
});

function RouteComponent() {
	const project = Route.useLoaderData();
	return (
		<BasicLayout>
			<ProjectDetail project={project} />
		</BasicLayout>
	);
}

function NotFoundComponent() {
	const { t } = useTranslation();

	return (
		<BasicLayout>
			<Text>{t.projectNotFound}</Text>
		</BasicLayout>
	);
}
