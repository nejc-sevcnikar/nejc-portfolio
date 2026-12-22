import { Section } from "@/components/section/Section";
import { EducationCard } from "@/compositions/shared/education-card/EducationCard";
import classes from "./AboutSkills.module.scss";
import { CvCard } from "./cv/CvCard";
import { TechnicalToolkit } from "./technical-toolkit/TechnicalToolkit";

export const AboutSkills = () => {
	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<TechnicalToolkit />
			<div className={classes.cards}>
				<EducationCard />
				<CvCard />
			</div>
		</Section>
	);
};

export default AboutSkills;
