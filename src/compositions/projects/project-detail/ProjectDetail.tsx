import { Text } from "@/components/text/Text";
import type { Project } from "@/data/projects";
import classes from "./ProjectDetail.module.scss";

export interface ProjectDetailProps {
	project: Project;
}

const ProjectDetail = ({ project }: ProjectDetailProps) => {
	return (
		<div className={classes.root}>
			<Text type="h1">{project.title}</Text>
			<Text>{project.description}</Text>
			<img src={project.image} alt={project.title} />
		</div>
	);
};

export default ProjectDetail;
