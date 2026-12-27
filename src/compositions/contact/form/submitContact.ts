import { env } from "cloudflare:workers";
import { createServerFn } from "@tanstack/react-start";

const topics = ["full-time", "contract", "other"] as const;

export type SubmitContactResult = { ok: true } | { ok: false };

export const submitContact = createServerFn({ method: "POST" })
	.validator((data: FormData) => {
		if (!(data instanceof FormData)) {
			throw new Error("Invalid form data");
		}
		return {
			name: data.get("name")?.toString().trim() ?? "",
			email: data.get("email")?.toString().trim() ?? "",
			company: data.get("company")?.toString().trim() ?? "",
			topic: data.get("topic")?.toString() ?? "",
			message: data.get("message")?.toString().trim() ?? "",
			website: data.get("website")?.toString().trim() ?? "",
		};
	})
	.handler(async ({ data }): Promise<SubmitContactResult> => {
		if (data.website) {
			return { ok: true };
		}
		if (
			!data.name ||
			!data.email ||
			!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
			!topics.includes(data.topic as (typeof topics)[number]) ||
			!data.message
		) {
			return { ok: false };
		}
		const apiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY;
		const toEmail = env.CONTACT_TO_EMAIL || process.env.CONTACT_TO_EMAIL;
		const fromEmail =
			env.CONTACT_FROM_EMAIL ||
			process.env.CONTACT_FROM_EMAIL ||
			"onboarding@resend.dev";
		if (!apiKey || !toEmail) {
			return { ok: false };
		}
		try {
			const response = await fetch("https://api.resend.com/emails", {
				method: "POST",
				headers: {
					Authorization: `Bearer ${apiKey}`,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					from: fromEmail,
					to: [toEmail],
					reply_to: data.email,
					subject: `Portfolio contact (${data.topic}): ${data.name}`,
					text: [
						`Name: ${data.name}`,
						`Email: ${data.email}`,
						`Company: ${data.company || "-"}`,
						`Topic: ${data.topic}`,
						"",
						data.message,
					].join("\n"),
				}),
			});
			if (!response.ok) {
				return { ok: false };
			}
			return { ok: true };
		} catch {
			return { ok: false };
		}
	});
