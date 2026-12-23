import CtaBand from "@/compositions/shared/cta-band/CtaBand";
import type { Project } from "@/data/projects";
import { ProjectContributions } from "./contributions/ProjectContributions";
import { ProjectHero } from "./hero/ProjectHero";
import { ProjectOverview } from "./overview/ProjectOverview";

export interface ProjectDetailProps {
	project: Project;
}

const ProjectDetail = ({ project }: ProjectDetailProps) => {
	return (
		<>
			<ProjectHero project={project} />
			<ProjectOverview project={project} />
			<ProjectContributions contributions={project.contributions} />
			<CtaBand />
		</>
	);
};

export default ProjectDetail;
