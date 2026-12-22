import CtaBand from "@/compositions/shared/cta-band/CtaBand";
import { ExperienceHero } from "./hero/ExperienceHero";
import { ExperienceTimelineSidebar } from "./timeline-sidebar/ExperienceTimelineSidebar";

const Experience = () => {
	return (
		<>
			<ExperienceHero />
			<ExperienceTimelineSidebar />
			<CtaBand />
		</>
	);
};

export default Experience;
