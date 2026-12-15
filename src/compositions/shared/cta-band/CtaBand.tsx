import { Button } from "@/components/button/Button";
import { Section } from "@/components/section/Section";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { linkedInUrl } from "@/data/contact";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./CtaBand.module.scss";

export const CtaBand = () => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";

	return (
		<Section>
			<div className={classes.root}>
				<TitleAndValue
					className={classes.copy}
					title={t.ctaBand.heading}
					titleType="h2-xl"
					value={t.ctaBand.text}
					valueType="lead"
					styles={{ titleClass: classes.title, valueClass: classes.value }}
				/>
				<Button
					type="solid"
					color="dark"
					size="big"
					href={`${prefix}/contact`}
					text={t.ctaBand.message}
				/>
				<Button
					type="solid"
					color="light"
					size="big"
					href={linkedInUrl}
					text={t.ctaBand.linkedIn}
				/>
			</div>
		</Section>
	);
};

export default CtaBand;
