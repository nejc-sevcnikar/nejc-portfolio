import { createFileRoute } from "@tanstack/react-router";
import Experience from "@/compositions/experience/Experience";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";

export const Route = createFileRoute("/{-$locale}/experience")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<Experience />
		</BasicLayout>
	);
}
