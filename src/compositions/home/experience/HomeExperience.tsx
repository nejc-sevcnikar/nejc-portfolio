import { Button } from "@/components/button/Button";
import { Text } from "@/components/text/Text";
import { Timeline } from "@/components/timeline/Timeline";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./HomeExperience.module.scss";

const experienceItems = [
	{ key: "current", company: "Equaleyes Solutions" },
	{ key: "student", company: "Equaleyes Solutions" },
	{ key: "intern", company: "Equaleyes Solutions" },
] as const;

export const HomeExperience = () => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";

	return (
		<div className={classes.root}>
			<TitleAndValue
				className={classes.heading}
				title={t.home.experience.eyebrow}
				titleType="eyebrow"
				value={
					<>
						{t.home.experience.title}
						<span className={classes.accent}>.</span>
					</>
				}
				valueType="h2"
				gap={14}
				styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
			/>
			<Timeline
				items={experienceItems.map((item) => (
					<TitleAndValue
						key={item.key}
						title={t.home.experience.items[item.key].period}
						titleType="tag"
						value={t.home.experience.items[item.key].role}
						valueType="h3"
						gap={0}
						styles={{ titleClass: classes.period, valueClass: classes.role }}
					>
						<Text type="small" className={classes.company}>
							{item.company}
						</Text>
					</TitleAndValue>
				))}
			/>
			<Button
				type="link"
				color="dark"
				href={`${prefix}/experience`}
				text={t.home.experience.fullExperience}
				className={classes.link}
			/>
		</div>
	);
};

export default HomeExperience;
