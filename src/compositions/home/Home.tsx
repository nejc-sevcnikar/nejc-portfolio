import CtaBand from "@/compositions/shared/cta-band/CtaBand";
import { Hero } from "./hero/Hero";
import Stats from "./stats/Stats";
import "./Home.module.scss";

const Home = () => {
	return (
		<>
			<Hero />
			<Stats />
			<CtaBand />
		</>
	);
};

export default Home;
