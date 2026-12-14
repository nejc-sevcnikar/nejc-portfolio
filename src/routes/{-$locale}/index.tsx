import { createFileRoute } from "@tanstack/react-router";
import Home from "@/compositions/home/Home";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";

export const Route = createFileRoute("/{-$locale}/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<Home />
		</BasicLayout>
	);
}
