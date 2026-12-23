import CtaBand from "@/compositions/shared/cta-band/CtaBand";
import { ProjectsHero } from "./hero/ProjectsHero";
import { SelectedProjects } from "./selected-projects/SelectedProjects";

const Projects = () => {
	return (
		<>
			<ProjectsHero />
			<SelectedProjects />
			<CtaBand />
		</>
	);
};

export default Projects;
