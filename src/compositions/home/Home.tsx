import { Hero } from "./hero/Hero";
import Stats from "./stats/Stats";
import "./Home.module.scss";

const Home = () => {
	return (
		<>
			<Hero />
			<Stats />
		</>
	);
};

export default Home;
