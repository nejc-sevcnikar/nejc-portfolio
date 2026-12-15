import { Button } from "@/components/button/Button";
import { ProjectCard } from "@/components/project-card/ProjectCard";
import { Section } from "@/components/section/Section";
import { SectionHeading } from "@/components/section-heading/SectionHeading";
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
		<Section backgroundColor="bg" className={classes.root}>
			<div className={classes.layout}>
				<SectionHeading
					eyebrow={t.home.projects.eyebrow}
					title={t.home.projects.title}
					action={
						<Button
							type="link"
							color="dark"
							href={`${prefix}/projects`}
							text={t.home.projects.allProjects}
						/>
					}
				/>
				<div className={classes.cards}>
					{selectedProjects.map((project) => (
						<ProjectCard
							key={project.id}
							className={classes.card}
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
