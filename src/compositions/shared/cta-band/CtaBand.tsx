import { Button } from "@/components/button/Button";
import { Section } from "@/components/section/Section";
import { linkedInUrl } from "@/data/contact";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./CtaBand.module.scss";

export const CtaBand = () => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";

	return (
		<Section>
			<div className={classes.root}>
				<div className={classes.copy}>
					<h2 className={classes.heading}>{t.ctaBand.heading}</h2>
					<p className={classes.text}>{t.ctaBand.text}</p>
				</div>
				<div className={classes.actions}>
					<Button
						type="solid"
						color="dark"
						size="big"
						href={`${prefix}/contact`}
						text={t.ctaBand.message}
						className={classes.button}
					/>
					<Button
						type="solid"
						color="light"
						size="big"
						href={linkedInUrl}
						text={t.ctaBand.linkedIn}
						className={classes.button}
					/>
				</div>
			</div>
		</Section>
	);
};

export default CtaBand;
