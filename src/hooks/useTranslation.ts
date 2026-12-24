import { useParams } from "@tanstack/react-router";
import { type Locale, translations } from "@/translations";

export const useTranslation = () => {
	const { locale } = useParams({ strict: false });
	const resolved: Locale = locale === "sl" ? "sl" : "en";
	return { t: translations[resolved], locale: resolved };
};
