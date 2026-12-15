import { Text } from "@/components/text/Text";
import { useTranslation } from "@/hooks/useTranslation";
import "./Projects.module.scss";

export interface ProjectsProps {
	placeholder?: string;
}

const Projects = ({ placeholder }: ProjectsProps) => {
	const { t } = useTranslation();

	return <Text>{placeholder ?? t.pages.projects}</Text>;
};

export default Projects;
