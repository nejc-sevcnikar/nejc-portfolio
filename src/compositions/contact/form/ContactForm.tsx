import { type FormEvent, useRef } from "react";
import { Button } from "@/components/button/Button";
import { FormField } from "@/components/form-field/FormField";
import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ContactForm.module.scss";

const topicOptions = ["full-time", "contract", "other"] as const;

export const ContactForm = () => {
	const { t } = useTranslation();
	const formRef = useRef<HTMLFormElement>(null);

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		console.log(
			JSON.stringify(
				{
					name: formData.get("name"),
					email: formData.get("email"),
					company: formData.get("company"),
					topic: formData.get("topic"),
					message: formData.get("message"),
				},
				null,
				2,
			),
		);
	};

	return (
		<form ref={formRef} className={classes.root} onSubmit={handleSubmit}>
			<button type="submit" hidden>
				{t.contact.form.submit}
			</button>
			<Text type="h3" className={classes.title}>
				{t.contact.form.title}
			</Text>
			<div className={classes.fields}>
				<FormField label={t.contact.form.name} htmlFor="contact-name">
					<input
						id="contact-name"
						name="name"
						type="text"
						required
						placeholder={t.contact.form.namePlaceholder}
					/>
				</FormField>
				<FormField label={t.contact.form.email} htmlFor="contact-email">
					<input
						id="contact-email"
						name="email"
						type="email"
						required
						placeholder={t.contact.form.emailPlaceholder}
					/>
				</FormField>
				<FormField label={t.contact.form.company} htmlFor="contact-company">
					<input
						id="contact-company"
						name="company"
						type="text"
						placeholder={t.contact.form.companyPlaceholder}
					/>
				</FormField>
				<FormField label={t.contact.form.topic} htmlFor="contact-topic">
					<select id="contact-topic" name="topic" defaultValue="full-time">
						{topicOptions.map((option) => (
							<option key={option} value={option}>
								{t.contact.form.topicOptions[option]}
							</option>
						))}
					</select>
				</FormField>
				<FormField
					label={t.contact.form.message}
					htmlFor="contact-message"
					className={classes.fullWidth}
				>
					<textarea
						id="contact-message"
						name="message"
						rows={5}
						required
						placeholder={t.contact.form.messagePlaceholder}
					/>
				</FormField>
			</div>
			<div className={classes.footer}>
				<Text type="small" className={classes.note}>
					{t.contact.form.note}
				</Text>
				<Button
					type="solid"
					color="primary"
					size="big"
					text={t.contact.form.submit}
					className={classes.submit}
					onClick={() => formRef.current?.requestSubmit()}
				/>
			</div>
		</form>
	);
};

export default ContactForm;
