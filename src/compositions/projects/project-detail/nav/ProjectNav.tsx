import { Button } from "@/components/button/Button";
import { ArrowLeftIcon } from "@/components/icons/ArrowLeftIcon";
import { ArrowRightIcon } from "@/components/icons/ArrowRightIcon";
import { Section } from "@/components/section/Section";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { type Project, projects } from "@/data/projects";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./ProjectNav.module.scss";

export interface ProjectNavProps {
	project: Project;
}

export const ProjectNav = ({ project }: ProjectNavProps) => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";
	const index = projects.findIndex((item) => item.id === project.id);
	const previous = projects[(index - 1 + projects.length) % projects.length];
	const next = projects[(index + 1) % projects.length];

	return (
		<Section
			backgroundColor="bg"
			className={classes.root}
			styles={{ innerClass: classes.inner }}
		>
			<Button
				type="link"
				color="dark"
				href={`${prefix}/projects/${previous.id}`}
				className={classes.previous}
			>
				<ArrowLeftIcon className={classes.icon} />
				<TitleAndValue
					title={t.projects.detail.previous}
					titleType="eyebrow"
					value={previous.name}
					valueType="h3"
					gap={8}
					styles={{
						titleClass: classes.label,
						valueClass: classes.title,
					}}
				/>
			</Button>
			<Button
				type="link"
				color="dark"
				href={`${prefix}/projects/${next.id}`}
				className={classes.next}
			>
				<TitleAndValue
					title={t.projects.detail.next}
					titleType="eyebrow"
					value={next.name}
					valueType="h3"
					gap={8}
					styles={{
						titleClass: classes.label,
						valueClass: classes.title,
					}}
				/>
				<ArrowRightIcon className={classes.icon} />
			</Button>
		</Section>
	);
};

export default ProjectNav;
