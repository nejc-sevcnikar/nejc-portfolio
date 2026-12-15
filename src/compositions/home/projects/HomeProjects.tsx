import { Button } from "@/components/button/Button";
import { ProjectCard } from "@/components/project-card/ProjectCard";
import { Section } from "@/components/section/Section";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { projects } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./HomeProjects.module.scss";

const selectedProjects = projects
	.filter((project) => project.featured)
	.slice(0, 3);

export const HomeProjects = () => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";

	return (
		<Section backgroundColor="bg">
			<div className={classes.root}>
				<div className={classes.heading}>
					<TitleAndValue
						title={t.home.projects.eyebrow}
						titleType="eyebrow"
						value={t.home.projects.title}
						valueType="h2"
						gap={14}
						styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
					/>
					<Button
						type="link"
						color="dark"
						href={`${prefix}/projects`}
						text={t.home.projects.allProjects}
					/>
				</div>
				<div className={classes.cards}>
					{selectedProjects.map((project) => (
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
		</Section>
	);
};

export default HomeProjects;
