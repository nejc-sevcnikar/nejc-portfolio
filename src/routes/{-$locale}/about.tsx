import { createFileRoute } from "@tanstack/react-router";
import About from "@/compositions/about/About";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";

export const Route = createFileRoute("/{-$locale}/about")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<About />
		</BasicLayout>
	);
}
