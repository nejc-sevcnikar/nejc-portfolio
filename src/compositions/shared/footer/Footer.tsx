import classNames from "classnames";
import type { CSSProperties } from "react";
import { Button } from "@/components/button/Button";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./Footer.module.scss";

const email = "nejc.sevcnikar.work@gmail.com";
const linkedInUrl = "https://www.linkedin.com/in/";

const links = [
	{ href: `mailto:${email}`, text: email },
	{ href: linkedInUrl, text: "LinkedIn" },
];

export interface FooterProps {
	className?: string;
	styles?: CSSProperties;
}

const Footer = ({ className, styles }: FooterProps) => {
	const { t } = useTranslation();

	return (
		<footer className={classNames(classes.root, className)} style={styles}>
			<Section backgroundColor="bg" className={classes.section}>
				<div className={classes.row}>
					<Text type="small" className={classes.copyright}>
						{t.copyright}
					</Text>
					<div className={classes.links}>
						{links.map((link) => (
							<Button
								key={link.href}
								type="link"
								color="dark"
								size="small"
								href={link.href}
								text={link.text}
								className={classes.link}
							/>
						))}
					</div>
				</div>
			</Section>
		</footer>
	);
};

export default Footer;
