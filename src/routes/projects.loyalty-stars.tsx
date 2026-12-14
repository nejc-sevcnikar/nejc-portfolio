import { createFileRoute } from "@tanstack/react-router";

import LoyaltyStars from "@/compositions/projects/loyalty-stars/LoyaltyStars";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";

export const Route = createFileRoute("/projects/loyalty-stars")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<BasicLayout>
			<LoyaltyStars />
		</BasicLayout>
	);
}
