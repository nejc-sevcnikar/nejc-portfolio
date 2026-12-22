import CtaBand from "@/compositions/shared/cta-band/CtaBand";
import { AboutIntro } from "./intro/AboutIntro";
import { AboutSkills } from "./skills/AboutSkills";
import { AboutValues } from "./values/AboutValues";

const About = () => {
	return (
		<>
			<AboutIntro />
			<AboutValues />
			<AboutSkills />
			<CtaBand />
		</>
	);
};

export default About;
