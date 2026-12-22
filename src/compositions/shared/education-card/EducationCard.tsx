import { Text } from "@/components/text/Text";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./EducationCard.module.scss";

const educationItems = [{ key: "university" }, { key: "highSchool" }] as const;

export const EducationCard = () => {
	const { t } = useTranslation();

	return (
		<article className={classes.root}>
			<Text type="eyebrow" className={classes.eyebrow}>
				{t.about.education.eyebrow}
			</Text>
			<div className={classes.list}>
				{educationItems.map((item) => (
					<TitleAndValue
						key={item.key}
						title={t.about.education.items[item.key].title}
						titleType="card"
						value={t.about.education.items[item.key].description}
						valueType="small"
						gap={4}
						className={classes.item}
						styles={{
							titleClass: classes.itemTitle,
							valueClass: classes.itemMeta,
						}}
					/>
				))}
			</div>
		</article>
	);
};

export default EducationCard;
