import type { Project } from "@/data/projects";
import { ProjectHero } from "./hero/ProjectHero";
import classes from "./ProjectDetail.module.scss";

export interface ProjectDetailProps {
	project: Project;
}

const ProjectDetail = ({ project }: ProjectDetailProps) => {
	return (
		<div className={classes.root}>
			<ProjectHero project={project} />
		</div>
	);
};

export default ProjectDetail;
