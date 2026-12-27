import { Button } from "@/components/button/Button";
import { ContactRow } from "@/components/contact-row/ContactRow";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { MailIcon } from "@/components/icons/MailIcon";
import { PinIcon } from "@/components/icons/PinIcon";
import { Text } from "@/components/text/Text";
import { email, linkedInUrl } from "@/data/contact";
import { cvLinks } from "@/data/cv";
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
				{contactRows.map((row) => (
					<ContactRow
						key={row.key}
						icon={<row.Icon />}
						iconColor={row.color}
						title={t.contact.intro[row.labelKey]}
						value={"value" in row ? row.value : t.location}
						href={"href" in row ? row.href : undefined}
						target={"target" in row ? row.target : undefined}
						rel={"rel" in row ? row.rel : undefined}
					/>
				))}
			</div>
			<div className={classes.cv}>
				<Text type="small" className={classes.cvPrompt}>
					{t.contact.intro.cvPrompt}
				</Text>
				{cvLinks.map((item) => (
					<span key={item.key} className={classes.cvItem}>
						<Button
							type="link"
							color="dark"
							size="small"
							href={item.href}
							target="_blank"
							rel="noopener noreferrer"
							text={item.label}
							className={classes.cvLink}
						/>
					</span>
				))}
			</div>
		</div>
	);
};

export default ContactIntro;
