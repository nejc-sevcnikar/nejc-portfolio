import classNames from "classnames";
import { Button } from "@/components/button/Button";
import { ArrowLeftIcon } from "@/components/icons/ArrowLeftIcon";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import type { Project } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import { ProjectMeta } from "../meta/ProjectMeta";
import classes from "./ProjectHero.module.scss";

export interface ProjectHeroProps {
	project: Project;
}

export const ProjectHero = ({ project }: ProjectHeroProps) => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<Button
				type="link"
				color="dark"
				href={`${prefix}/projects`}
				leadIcon={<ArrowLeftIcon />}
				text={t.projects.detail.back}
				className={classes.back}
			/>
			<div className={classes.copy}>
				<Text type="eyebrow" className={classes.eyebrow}>
					{t.projects.detail.eyebrow} · {t.categories[project.category]}
				</Text>
				<Text type="h1" className={classes.title}>
					{project.name}
					<span className={classes.accent}>.</span>
				</Text>
				<Text type="lead" className={classes.lead}>
					{project.summary[locale]}
				</Text>
			</div>
			<ProjectMeta project={project} />
			<div
				className={classNames(
					classes.screenshot,
					project.isMobile && classes.mobileScreenshot,
				)}
			>
				<img src={project.image} alt={project.name} className={classes.image} />
			</div>
		</Section>
	);
};

export default ProjectHero;
