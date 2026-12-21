import { Section } from "@/components/section/Section";
import CtaBand from "@/compositions/shared/cta-band/CtaBand";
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
				className={classes.toolkitExperienceSection}
				styles={{ innerClass: classes.toolkitExperience }}
			>
				<HomeToolkit />
			</Section>
			<CtaBand />
		</>
	);
};

export default Home;
