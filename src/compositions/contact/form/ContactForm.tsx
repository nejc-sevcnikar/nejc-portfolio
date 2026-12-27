import { useServerFn } from "@tanstack/react-start";
import classNames from "classnames";
import { type FormEvent, useRef, useState } from "react";
import { Button } from "@/components/button/Button";
import { FormField } from "@/components/form-field/FormField";
import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ContactForm.module.scss";
import { submitContact } from "./submitContact";

const topicOptions = ["full-time", "contract", "other"] as const;

export const ContactForm = () => {
	const { t } = useTranslation();
	const formRef = useRef<HTMLFormElement>(null);
	const submit = useServerFn(submitContact);
	const [status, setStatus] = useState<
		"idle" | "submitting" | "success" | "error"
	>("idle");

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const form = e.currentTarget;
		setStatus("submitting");
		try {
			const result = await submit({ data: new FormData(form) });
			if (result.ok) {
				form.reset();
				setStatus("success");
			} else {
				setStatus("error");
			}
		} catch {
			setStatus("error");
		}
	};

	return (
		<form ref={formRef} className={classes.root} onSubmit={handleSubmit}>
			<button type="submit" hidden>
				{t.contact.form.submit}
			</button>
			<input
				className={classes.honeypot}
				type="text"
				name="website"
				tabIndex={-1}
				autoComplete="off"
				aria-hidden="true"
			/>
			<Text type="h3" className={classes.title}>
				{t.contact.form.title}
			</Text>
			<fieldset className={classes.fields} disabled={status === "submitting"}>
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
			</fieldset>
			{status === "success" || status === "error" ? (
				<Text
					type="small"
					className={classNames(
						classes.feedback,
						status === "success" ? classes.success : classes.error,
					)}
				>
					{status === "success" ? t.contact.form.success : t.contact.form.error}
				</Text>
			) : null}
			<div className={classes.footer}>
				<Text type="small" className={classes.note}>
					{t.contact.form.note}
				</Text>
				<Button
					type="solid"
					color="primary"
					size="big"
					text={
						status === "submitting"
							? t.contact.form.sending
							: t.contact.form.submit
					}
					className={classes.submit}
					disabled={status === "submitting"}
					onClick={() => formRef.current?.requestSubmit()}
				/>
			</div>
		</form>
	);
};

export default ContactForm;
