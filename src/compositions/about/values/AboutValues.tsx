import { IconBox } from "@/components/icon-box/IconBox";
import { CheckCircleIcon } from "@/components/icons/CheckCircleIcon";
import { CodeIcon } from "@/components/icons/CodeIcon";
import { GridIcon } from "@/components/icons/GridIcon";
import { LayersIcon } from "@/components/icons/LayersIcon";
import { Section } from "@/components/section/Section";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { ValueCard } from "@/components/value-card/ValueCard";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./AboutValues.module.scss";

const valueItems = [
	{ key: "cleanCode", color: "olive", Icon: CodeIcon },
	{ key: "componentDriven", color: "terracotta", Icon: GridIcon },
	{ key: "separationOfConcerns", color: "neutral", Icon: LayersIcon },
	{ key: "ownership", color: "red", Icon: CheckCircleIcon },
] as const;

export const AboutValues = () => {
	const { t } = useTranslation();

	return (
		<Section
			backgroundColor="surface-alt"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<TitleAndValue
				title={t.about.values.eyebrow}
				titleType="eyebrow"
				value={t.about.values.title}
				valueType="h2"
				gap={12}
				styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
			/>
			<div className={classes.cards}>
				{valueItems.map((item) => (
					<ValueCard
						key={item.key}
						title={t.about.values.items[item.key].title}
						description={t.about.values.items[item.key].description}
						icon={<IconBox color={item.color} icon={<item.Icon />} />}
					/>
				))}
			</div>
		</Section>
	);
};

export default AboutValues;
