export interface Project {
	slug: string;
	title: string;
	description: string;
	image: string;
}

export const projects: Project[] = [
	{
		slug: "loyalty-stars",
		title: "Loyalty Stars",
		description: "A short placeholder for the Loyalty Stars project.",
		image: "/images/projects/loyalty-stars.jpg",
	},
];
