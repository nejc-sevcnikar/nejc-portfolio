import type { Project } from "@/data/projects";
import { ProjectContributions } from "./contributions/ProjectContributions";
import { ProjectHero } from "./hero/ProjectHero";
import { ProjectOverview } from "./overview/ProjectOverview";
import classes from "./ProjectDetail.module.scss";

export interface ProjectDetailProps {
	project: Project;
}

const ProjectDetail = ({ project }: ProjectDetailProps) => {
	return (
		<div className={classes.root}>
			<ProjectHero project={project} />
			{project.overview ? <ProjectOverview project={project} /> : null}
			{project.contributions?.length ? (
				<ProjectContributions contributions={project.contributions} />
			) : null}
		</div>
	);
};

export default ProjectDetail;
