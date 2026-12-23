import { Button } from "@/components/button/Button";
import { IconBox } from "@/components/icon-box/IconBox";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { MailIcon } from "@/components/icons/MailIcon";
import { PinIcon } from "@/components/icons/PinIcon";
import { Text } from "@/components/text/Text";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { email, linkedInUrl } from "@/data/contact";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ContactIntro.module.scss";

const contactRows = [
	{
		key: "email",
		labelKey: "emailLabel",
		color: "olive",
		Icon: MailIcon,
		href: `mailto:${email}`,
		value: email,
	},
	{
		key: "linkedIn",
		labelKey: "linkedInLabel",
		color: "terracotta",
		Icon: LinkedInIcon,
		href: linkedInUrl,
		target: "_blank",
		rel: "noopener noreferrer",
		value: "Nejc Sevčnikar",
	},
	{
		key: "location",
		labelKey: "locationLabel",
		color: "neutral",
		Icon: PinIcon,
	},
] as const;

const cvLocales = ["EN", "SL", "US"] as const;

export const ContactIntro = () => {
	const { t } = useTranslation();

	return (
		<div className={classes.root}>
			<Text type="eyebrow" className={classes.eyebrow}>
				{t.contact.intro.eyebrow}
			</Text>
			<Text type="h1" className={classes.heading}>
				{t.contact.intro.titleStart}
				<span className={classes.accent}>{t.contact.intro.titleAccent}</span>
			</Text>
			<Text type="lead" className={classes.lead}>
				{t.contact.intro.lead}
			</Text>
			<div className={classes.rows}>
				{contactRows.map((row) => {
					const Component = "href" in row ? "a" : "div";

					return (
						<Component
							key={row.key}
							href={"href" in row ? row.href : undefined}
							target={"target" in row ? row.target : undefined}
							rel={"rel" in row ? row.rel : undefined}
							className={classes.row}
						>
							<IconBox color={row.color} icon={<row.Icon />} />
							<TitleAndValue
								title={t.contact.intro[row.labelKey]}
								titleType="eyebrow"
								value={"value" in row ? row.value : t.location}
								valueType="ui"
								gap={0}
								styles={{
									titleClass: classes.label,
									valueClass: classes.value,
								}}
							/>
						</Component>
					);
				})}
			</div>
			<div className={classes.cv}>
				<Text type="small" className={classes.cvPrompt}>
					{t.contact.intro.cvPrompt}
				</Text>
				{cvLocales.map((locale) => (
					<span key={locale} className={classes.cvItem}>
						<Button type="link" color="dark" size="small" text={locale} />
					</span>
				))}
			</div>
		</div>
	);
};

export default ContactIntro;
