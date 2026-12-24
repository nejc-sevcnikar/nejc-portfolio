import classNames from "classnames";
import { Button } from "@/components/button/Button";
import { DownloadIcon } from "@/components/icons/DownloadIcon";
import { Text } from "@/components/text/Text";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { cvFiles } from "@/data/cv";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./CvCard.module.scss";

const cvItems = [
	{
		key: "international",
		type: "solid",
		color: "primary",
		variant: "primaryRow",
		href: cvFiles.en,
	},
	{
		key: "slovenian",
		type: "outlined",
		color: "light",
		variant: "defaultRow",
		href: cvFiles.sl,
	},
	{
		key: "us",
		type: "outlined",
		color: "light",
		variant: "defaultRow",
		href: cvFiles.us,
	},
] as const;

export const CvCard = () => {
	const { t } = useTranslation();

	return (
		<article className={classes.root}>
			<TitleAndValue
				title={t.about.cv.eyebrow}
				titleType="eyebrow"
				value={t.about.cv.title}
				valueType="h3"
				gap={12}
				styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
			/>
			<Text type="ui" className={classes.subtitle}>
				{t.about.cv.subtitle}
			</Text>
			<div className={classes.rows}>
				{cvItems.map((item) => (
					<Button
						key={item.key}
						type={item.type}
						color={item.color}
						size="big"
						href={item.href}
						target="_blank"
						rel="noopener noreferrer"
						text={t.about.cv.items[item.key]}
						trailingIcon={<DownloadIcon />}
						className={classNames(classes.row, classes[item.variant])}
					/>
				))}
			</div>
		</article>
	);
};

export default CvCard;
