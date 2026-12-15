import { Hero } from "./hero/Hero";
import HomeProjects from "./projects/HomeProjects";
import Stats from "./stats/Stats";
import "./Home.module.scss";

const Home = () => {
	return (
		<>
			<Hero />
			<Stats />
			<HomeProjects />
		</>
	);
};

export default Home;
