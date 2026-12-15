import { createFileRoute } from "@tanstack/react-router";
import Projects from "@/compositions/projects/Projects";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";

export const Route = createFileRoute("/{-$locale}/projects/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<Projects />
		</BasicLayout>
	);
}
