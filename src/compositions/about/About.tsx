import { AboutIntro } from "./intro/AboutIntro";
import { AboutSkills } from "./skills/AboutSkills";
import { AboutValues } from "./values/AboutValues";

const About = () => {
	return (
		<>
			<AboutIntro />
			<AboutValues />
			<AboutSkills />
		</>
	);
};

export default About;
