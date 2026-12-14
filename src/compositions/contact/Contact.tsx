import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import "./Contact.module.scss";

export interface ContactProps {
	placeholder?: string;
}

const Contact = ({ placeholder }: ContactProps) => {
	const { t } = useTranslation();

	return <Text>{placeholder ?? t.pages.contact}</Text>;
};

export default Contact;
