import { Button } from "@/components/button/Button";
import { Chip } from "@/components/chip/Chip";
import { ArrowRightIcon } from "@/components/icons/ArrowRightIcon";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { Timeline } from "@/components/timeline/Timeline";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { EducationCard } from "@/compositions/shared/education-card/EducationCard";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ExperienceTimelineSidebar.module.scss";

const timelineItems = [
	{
		key: "current",
		tags: ["React", "Next.js", "TypeScript", "Angular", "PWA"],
	},
	{ key: "student", tags: [] },
	{ key: "intern", tags: [] },
	{ key: "industrial", tags: [] },
	{ key: "erasmus", tags: [] },
] as const;

const summaryItems = [
	{ key: "years" },
	{ key: "domains" },
	{ key: "reviews" },
] as const;

export const ExperienceTimelineSidebar = () => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<Timeline
				className={classes.timeline}
				items={timelineItems.map((item) => (
					<div key={item.key} className={classes.entry}>
						<TitleAndValue
							title={t.experience.timeline.items[item.key].period}
							titleType="tag"
							value={t.experience.timeline.items[item.key].role}
							valueType="h3"
							gap={0}
							styles={{
								titleClass: classes.period,
								valueClass: classes.role,
							}}
						>
							<Text type="small" className={classes.org}>
								{t.experience.timeline.items[item.key].org}
							</Text>
							<div className={classes.bullets}>
								{t.experience.timeline.items[item.key].bullets.map((bullet) => (
									<Text key={bullet} type="small" className={classes.bullet}>
										– {bullet}
									</Text>
								))}
							</div>
							{item.tags.length ? (
								<div className={classes.tags}>
									{item.tags.map((tag) => (
										<Chip key={tag} color="natural" text={tag} />
									))}
								</div>
							) : null}
						</TitleAndValue>
					</div>
				))}
			/>
			<aside className={classes.sidebar}>
				<article className={classes.summary}>
					<Text type="eyebrow" className={classes.eyebrow}>
						{t.experience.sidebar.eyebrow}
					</Text>
					<div className={classes.summaryList}>
						{summaryItems.map((item) => (
							<TitleAndValue
								key={item.key}
								title={t.experience.sidebar.items[item.key].title}
								titleType="card"
								value={t.experience.sidebar.items[item.key].description}
								valueType="small"
								gap={4}
								className={classes.summaryItem}
								styles={{
									titleClass: classes.summaryTitle,
									valueClass: classes.summaryValue,
								}}
							/>
						))}
					</div>
				</article>
				<EducationCard />
				<Button
					type="solid"
					color="dark"
					size="big"
					trailingIcon={<ArrowRightIcon />}
					text={t.experience.sidebar.seeProjects}
					href={`${prefix}/projects`}
					className={classes.projectsButton}
				/>
			</aside>
		</Section>
	);
};

export default ExperienceTimelineSidebar;
