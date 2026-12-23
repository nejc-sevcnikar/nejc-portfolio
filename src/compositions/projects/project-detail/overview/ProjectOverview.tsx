import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import type { Project } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ProjectOverview.module.scss";

export interface ProjectOverviewProps {
	project: Project;
}

export const ProjectOverview = ({ project }: ProjectOverviewProps) => {
	const { t, locale } = useTranslation();
	const heading =
		project.overviewTitle?.[locale] ?? project.type?.[locale] ?? project.name;

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<TitleAndValue
				title={t.projects.detail.overview}
				titleType="eyebrow"
				value={
					<>
						{heading.endsWith(".") ? heading.slice(0, -1) : heading}
						<span className={classes.accent}>.</span>
					</>
				}
				valueType="h2"
				gap={12}
				styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
			/>
			<div className={classes.copy}>
				{project.overview?.[locale].split("\n\n").map((paragraph) => (
					<Text key={paragraph} type="body" className={classes.paragraph}>
						{paragraph}
					</Text>
				))}
			</div>
		</Section>
	);
};

export default ProjectOverview;
