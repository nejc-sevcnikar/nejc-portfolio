import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import "./About.module.scss";

export interface AboutProps {
	placeholder?: string;
}

const About = ({ placeholder }: AboutProps) => {
	const { t } = useTranslation();

	return <Text>{placeholder ?? t.pages.about}</Text>;
};

export default About;
