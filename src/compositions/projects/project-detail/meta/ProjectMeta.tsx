import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import type { Project } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ProjectMeta.module.scss";

export interface ProjectMetaProps {
	project: Project;
}

export const ProjectMeta = ({ project }: ProjectMetaProps) => {
	const { t, locale } = useTranslation();

	return (
		<div className={classes.root}>
			<TitleAndValue
				title={t.projects.detail.role}
				titleType="eyebrow"
				value={project.role[locale]}
				valueType="ui"
				gap={8}
				styles={{
					titleClass: classes.label,
					valueClass: classes.value,
				}}
			/>
			<TitleAndValue
				title={t.projects.detail.team}
				titleType="eyebrow"
				value={project.team[locale]}
				valueType="ui"
				gap={8}
				styles={{
					titleClass: classes.label,
					valueClass: classes.value,
				}}
			/>
			<TitleAndValue
				title={t.projects.detail.company}
				titleType="eyebrow"
				value={project.company[locale]}
				valueType="ui"
				gap={8}
				styles={{
					titleClass: classes.label,
					valueClass: classes.value,
				}}
			/>
			<TitleAndValue
				title={t.projects.detail.stack}
				titleType="eyebrow"
				value={project.stack.join(" · ")}
				valueType="ui"
				gap={8}
				className={classes.stack}
				styles={{
					titleClass: classes.label,
					valueClass: classes.value,
				}}
			/>
		</div>
	);
};

export default ProjectMeta;
