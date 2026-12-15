import { createFileRoute } from "@tanstack/react-router";
import Contact from "@/compositions/contact/Contact";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";

export const Route = createFileRoute("/{-$locale}/contact")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<Contact />
		</BasicLayout>
	);
}
