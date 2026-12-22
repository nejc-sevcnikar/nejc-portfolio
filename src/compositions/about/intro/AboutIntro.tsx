import { ProfileImage } from "@/components/profile-image/ProfileImage";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./AboutIntro.module.scss";

const metaItems = [
	{ key: "basedIn" },
	{ key: "languages" },
	{ key: "currently" },
] as const;

export const AboutIntro = () => {
	const { t } = useTranslation();

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.grid }}
		>
			<ProfileImage
				width={440}
				aspectRatio="1 / 1"
				alt={t.about.intro.photoAlt}
				className={classes.photo}
			/>
			<div className={classes.copy}>
				<TitleAndValue
					title={t.about.intro.eyebrow}
					titleType="eyebrow"
					value={t.about.intro.title}
					valueType="h1"
					gap={12}
					styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
				/>
				<div className={classes.paragraphs}>
					<Text type="body" className={classes.paragraph}>
						{t.about.intro.paragraph1}
					</Text>
					<Text type="body" className={classes.paragraph}>
						{t.about.intro.paragraph2}
					</Text>
				</div>
				<div className={classes.meta}>
					{metaItems.map((item) => (
						<TitleAndValue
							key={item.key}
							title={t.about.intro.meta[item.key].label}
							titleType="eyebrow"
							value={t.about.intro.meta[item.key].value}
							valueType="ui"
							gap={4}
							className={classes.metaItem}
							styles={{
								titleClass: classes.metaLabel,
								valueClass: classes.metaValue,
							}}
						/>
					))}
				</div>
			</div>
		</Section>
	);
};

export default AboutIntro;
