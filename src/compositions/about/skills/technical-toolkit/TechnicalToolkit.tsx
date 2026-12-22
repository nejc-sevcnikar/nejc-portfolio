import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./TechnicalToolkit.module.scss";

const skillItems = [
	{ key: "frontend" },
	{ key: "architecture" },
	{ key: "stateForms" },
	{ key: "ui" },
	{ key: "apis" },
	{ key: "testing" },
] as const;

export const TechnicalToolkit = () => {
	const { t } = useTranslation();

	return (
		<div className={classes.root}>
			<TitleAndValue
				title={t.about.skills.eyebrow}
				titleType="eyebrow"
				value={t.about.skills.title}
				valueType="h2"
				gap={12}
				styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
			/>
			<div className={classes.grid}>
				{skillItems.map((item) => (
					<TitleAndValue
						key={item.key}
						title={t.about.skills.items[item.key].title}
						titleType="h3"
						value={t.about.skills.items[item.key].description}
						valueType="ui"
						gap={12}
						className={classes.item}
						styles={{
							titleClass: classes.itemTitle,
							valueClass: classes.itemText,
						}}
					/>
				))}
			</div>
		</div>
	);
};

export default TechnicalToolkit;
