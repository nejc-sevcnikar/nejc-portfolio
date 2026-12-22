import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ProjectsHero.module.scss";

export const ProjectsHero = () => {
	const { t } = useTranslation();

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<div className={classes.copy}>
				<Text type="eyebrow" className={classes.eyebrow}>
					{t.projects.hero.eyebrow}
				</Text>
				<Text type="h1" className={classes.heading}>
					{t.projects.hero.titleStart}
					<span className={classes.accent}>{t.projects.hero.titleAccent}</span>
				</Text>
				<Text type="lead" className={classes.lead}>
					{t.projects.hero.lead}
				</Text>
			</div>
		</Section>
	);
};

export default ProjectsHero;
