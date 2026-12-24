import { Button } from "@/components/button/Button";
import { DownloadIcon } from "@/components/icons/DownloadIcon";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { cvFiles } from "@/data/cv";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ExperienceHero.module.scss";

export const ExperienceHero = () => {
	const { t, locale } = useTranslation();

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<div className={classes.copy}>
				<Text type="eyebrow" className={classes.eyebrow}>
					{t.experience.hero.eyebrow}
				</Text>
				<Text type="h1" className={classes.heading}>
					{t.experience.hero.titleStart}
					<span className={classes.accent}>
						{t.experience.hero.titleAccent}
					</span>
				</Text>
				<Text type="lead" className={classes.lead}>
					{t.experience.hero.lead}
				</Text>
			</div>
			<Button
				type="outlined"
				color="dark"
				size="big"
				href={locale === "sl" ? cvFiles.sl : cvFiles.en}
				target="_blank"
				rel="noopener noreferrer"
				leadIcon={<DownloadIcon />}
				text={t.experience.hero.downloadCv}
				className={classes.downloadButton}
			/>
		</Section>
	);
};

export default ExperienceHero;
