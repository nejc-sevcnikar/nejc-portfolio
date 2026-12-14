import { useParams } from "@tanstack/react-router";
import { type Locale, translations } from "@/translations";

export const useTranslation = () => {
	const { locale = "en" } = useParams({ strict: false });
	return { t: translations[locale as Locale], locale: locale as Locale };
};
