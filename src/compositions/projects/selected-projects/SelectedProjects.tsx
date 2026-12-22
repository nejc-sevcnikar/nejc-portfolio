import classNames from "classnames";
import { useState } from "react";
import { Chip } from "@/components/chip/Chip";
import { ProjectCard } from "@/components/project-card/ProjectCard";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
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

const selectedProjects = projects.filter((project) => project.featured);
const additionalProjects = projects.filter((project) => !project.featured);

export const SelectedProjects = () => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";
	const [filter, setFilter] = useState<(typeof categories)[number]>("all");
	const filteredSelected = selectedProjects.filter(
		(project) =>
			filter === "all" || project.category === categoryValues[filter],
	);
	const filteredAdditional = additionalProjects.filter(
		(project) =>
			filter === "all" || project.category === categoryValues[filter],
	);

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<div className={classes.filters}>
				{categories.map((category) => (
					<Chip
						key={category}
						color={filter === category ? "black" : "empty"}
						onClick={() => setFilter(category)}
						className={classNames(
							classes.filterPill,
							filter === category && classes.active,
						)}
					>
						{category === "all"
							? t.projects.list.all
							: t.categories[categoryValues[category]]}
						<span className={classes.count}>
							{" "}
							·{" "}
							{
								projects.filter(
									(project) =>
										category === "all" ||
										project.category === categoryValues[category],
								).length
							}
						</span>
					</Chip>
				))}
			</div>
			{filteredSelected.length ? (
				<div className={classes.selected}>
					<Text type="h3" className={classes.selectedHeading}>
						{t.projects.list.selected}
					</Text>
					<div className={classes.cards}>
						{filteredSelected.map((project) => (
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
			{filteredAdditional.length ? (
				<div
					className={classNames(
						classes.additional,
						!filteredSelected.length && classes.additionalOnly,
					)}
				>
					<TitleAndValue
						title={t.projects.list.additional}
						titleType="eyebrow"
						value={
							<>
								{t.projects.list.additionalTitle}
								<span className={classes.accent}>.</span>
							</>
						}
						valueType="h2"
						gap={12}
						styles={{
							titleClass: classes.eyebrow,
							valueClass: classes.additionalHeading,
						}}
					/>
					<div className={classes.rows}>
						{filteredAdditional.map((project) => (
							<div key={project.id} className={classes.row}>
								<Text type="card" className={classes.name}>
									{project.name}
								</Text>
								<Text type="body" className={classes.description}>
									{project.summary[locale]}
								</Text>
								<Chip
									color="natural"
									text={t.categories[project.category]}
									className={classes.category}
								/>
							</div>
						))}
					</div>
				</div>
			) : null}
		</Section>
	);
};

export default SelectedProjects;
