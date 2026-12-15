import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import "./Experience.module.scss";

export interface ExperienceProps {
	placeholder?: string;
}

const Experience = ({ placeholder }: ExperienceProps) => {
	const { t } = useTranslation();

	return <Text>{placeholder ?? t.pages.experience}</Text>;
};

export default Experience;
