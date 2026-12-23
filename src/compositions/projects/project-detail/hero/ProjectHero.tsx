import { Button } from "@/components/button/Button";
import { ArrowLeftIcon } from "@/components/icons/ArrowLeftIcon";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import type { Project } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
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
			<div className={classes.meta}>
				{project.role ? (
					<TitleAndValue
						title={t.projects.detail.role}
						titleType="eyebrow"
						value={project.role[locale]}
						valueType="ui"
						gap={8}
						styles={{
							titleClass: classes.metaLabel,
							valueClass: classes.metaValue,
						}}
					/>
				) : null}
				{project.team ? (
					<TitleAndValue
						title={t.projects.detail.team}
						titleType="eyebrow"
						value={project.team[locale]}
						valueType="ui"
						gap={8}
						styles={{
							titleClass: classes.metaLabel,
							valueClass: classes.metaValue,
						}}
					/>
				) : null}
				{project.company ? (
					<TitleAndValue
						title={t.projects.detail.company}
						titleType="eyebrow"
						value={project.company[locale]}
						valueType="ui"
						gap={8}
						styles={{
							titleClass: classes.metaLabel,
							valueClass: classes.metaValue,
						}}
					/>
				) : null}
				{project.stack?.length ? (
					<TitleAndValue
						title={t.projects.detail.stack}
						titleType="eyebrow"
						value={project.stack.join(" · ")}
						valueType="ui"
						gap={8}
						className={classes.stack}
						styles={{
							titleClass: classes.metaLabel,
							valueClass: classes.metaValue,
						}}
					/>
				) : null}
			</div>
			<div className={classes.screenshot}>
				<img src={project.image} alt={project.name} className={classes.image} />
			</div>
		</Section>
	);
};

export default ProjectHero;
