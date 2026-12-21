import { Section } from "@/components/section/Section";
import CtaBand from "@/compositions/shared/cta-band/CtaBand";
import HomeExperience from "./experience/HomeExperience";
import classes from "./Home.module.scss";
import { Hero } from "./hero/Hero";
import HomeProjects from "./projects/HomeProjects";
import Stats from "./stats/Stats";
import HomeToolkit from "./toolkit/HomeToolkit";

const Home = () => {
	return (
		<>
			<Hero />
			<Stats />
			<HomeProjects />
			<Section
				backgroundColor="surface-alt"
				styles={{ innerClass: classes.toolkitExperience }}
			>
				<HomeToolkit />
				<HomeExperience />
			</Section>
			<CtaBand />
		</>
	);
};

export default Home;
