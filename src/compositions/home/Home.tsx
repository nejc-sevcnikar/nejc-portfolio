import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import "./Home.module.scss";

export interface HomeProps {
	placeholder?: string;
}

const Home = ({ placeholder }: HomeProps) => {
	const { t } = useTranslation();

	return <Text>{placeholder ?? t.pages.home}</Text>;
};

export default Home;
