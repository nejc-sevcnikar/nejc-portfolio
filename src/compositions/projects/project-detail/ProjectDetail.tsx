import { Text } from "@/components/text/Text";
import type { Project } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ProjectDetail.module.scss";

export interface ProjectDetailProps {
	project: Project;
}

const ProjectDetail = ({ project }: ProjectDetailProps) => {
	const { locale } = useTranslation();

	return (
		<div className={classes.root}>
			<Text type="h1">{project.title[locale]}</Text>
			<Text>{project.description[locale]}</Text>
			<img src={project.image} alt={project.title[locale]} />
		</div>
	);
};

export default ProjectDetail;
