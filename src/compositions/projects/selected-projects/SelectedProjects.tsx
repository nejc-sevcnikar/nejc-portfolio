import { useState } from "react";
import { FilterBar } from "@/components/filter-bar/FilterBar";
import { ProjectCard } from "@/components/project-card/ProjectCard";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { projects } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./SelectedProjects.module.scss";

const categories = [
	"all",
	"fintech-web3",
	"business",
	"edtech",
	"media-content",
] as const;

const categoryValues = {
	"fintech-web3": "Fintech & Web3",
	business: "Business",
	edtech: "Edtech",
	"media-content": "Media & content",
} as const;

export const SelectedProjects = () => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";
	const [filter, setFilter] = useState<(typeof categories)[number]>("all");
	const filteredProjects = projects.filter(
		(project) =>
			filter === "all" || project.category === categoryValues[filter],
	);

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<FilterBar
				options={categories.map((category) => ({
					value: category,
					label:
						category === "all"
							? t.projects.list.all
							: t.categories[categoryValues[category]],
					count: projects.filter(
						(project) =>
							category === "all" ||
							project.category === categoryValues[category],
					).length,
				}))}
				value={filter}
				onChange={setFilter}
			/>
			{filteredProjects.length ? (
				<div className={classes.selected}>
					<Text type="h3" className={classes.selectedHeading}>
						{t.projects.list.selected}
					</Text>
					<div className={classes.cards}>
						{filteredProjects.map((project) => (
							<ProjectCard
								key={project.id}
								image={project.image}
								title={project.name}
								description={
									project.cardDescription?.[locale] ?? project.summary[locale]
								}
								category={t.categories[project.category]}
								roleShort={project.roleShort?.[locale]}
								tags={project.stack ?? []}
								href={`${prefix}/projects/${project.id}`}
							/>
						))}
					</div>
				</div>
			) : null}
		</Section>
	);
};

export default SelectedProjects;
