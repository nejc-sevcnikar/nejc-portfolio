import classNames from "classnames";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { ValueCard } from "@/components/value-card/ValueCard";
import type { ProjectContribution } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ProjectContributions.module.scss";

export interface ProjectContributionsProps {
	contributions: ProjectContribution[];
}

export const ProjectContributions = ({
	contributions,
}: ProjectContributionsProps) => {
	const { t, locale } = useTranslation();

	return (
		<Section
			backgroundColor="surface-alt"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<TitleAndValue
				title={t.projects.detail.contributionsEyebrow}
				titleType="eyebrow"
				value={t.projects.detail.contributionsTitle}
				valueType="h2"
				gap={12}
				styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
			/>
			<div className={classes.cards}>
				{contributions.map((item, index) => (
					<ValueCard
						key={item.title.en}
						title={item.title[locale]}
						description={item.text[locale]}
						icon={
							<Text
								type="ui"
								className={classNames(
									classes.number,
									index === 4 && classes.numberAccent,
								)}
							>
								{String(index + 1).padStart(2, "0")}
							</Text>
						}
						className={classes.card}
					/>
				))}
			</div>
		</Section>
	);
};

export default ProjectContributions;
