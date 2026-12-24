import classNames from "classnames";
import { Button } from "@/components/button/Button";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./NotFound.module.scss";

export interface NotFoundProps {
	className?: string;
}

export const NotFound = ({ className }: NotFoundProps) => {
	const { t, locale } = useTranslation();

	return (
		<Section
			backgroundColor="bg"
			className={classNames(classes.root, className)}
			styles={{ innerClass: classes.inner }}
		>
			<div className={classes.copy}>
				<Text type="eyebrow" className={classes.eyebrow}>
					{t.notFound.eyebrow}
				</Text>
				<Text type="h1" className={classes.title}>
					{t.notFound.title}
				</Text>
				<Text type="lead" className={classes.lead}>
					{t.notFound.lead}
				</Text>
				<Button
					type="solid"
					color="primary"
					size="big"
					href={locale === "sl" ? "/sl" : "/"}
					text={t.pages.home}
					className={classes.home}
				/>
			</div>
		</Section>
	);
};

export default NotFound;
