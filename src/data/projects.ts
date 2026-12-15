export interface Project {
	slug: string;
	title: { en: string; sl: string };
	description: { en: string; sl: string };
	image: string;
}

export const projects: Project[] = [
	{
		slug: "loyalty-stars",
		title: {
			en: "Loyalty Stars",
			sl: "Loyalty Stars",
		},
		description: {
			en: "A short placeholder for the Loyalty Stars project.",
			sl: "Kratek nadomestni opis projekta Loyalty Stars.",
		},
		image: "/images/projects/loyalty-stars.jpg",
	},
];
