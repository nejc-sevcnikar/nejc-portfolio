import classNames from "classnames";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "../button/Button";
import { Chip } from "../chip/Chip";
import { Text } from "../text/Text";
import classes from "./ProjectCard.module.scss";

export interface ProjectCardProps {
	image: string;
	title: string;
	description: string;
	category: string;
	roleShort?: string;
	tags: string[];
	href: string;
	className?: string;
}

export const ProjectCard = ({
	image,
	title,
	description,
	category,
	roleShort,
	tags,
	href,
	className,
}: ProjectCardProps) => {
	const { t } = useTranslation();

	return (
		<article className={classNames(classes.root, className)}>
			<img className={classes.image} src={image} alt={title} />
			<div className={classes.body}>
				<div className={classes.kicker}>
					<Text type="tag" className={classes.category}>
						{category}
					</Text>
					{roleShort && (
						<Text type="tag" className={classes.role}>
							{roleShort}
						</Text>
					)}
				</div>
				<Text type="h3" className={classes.title}>
					{title}
				</Text>
				<Text type="body" className={classes.description}>
					{description}
				</Text>
				<div className={classes.tags}>
					{tags.slice(0, 3).map((tag) => (
						<Chip key={tag} color="natural" text={tag} />
					))}
				</div>
				<Button
					type="link"
					color="dark"
					href={href}
					text={t.viewCaseStudy}
					className={classes.cta}
				/>
			</div>
		</article>
	);
};

export default ProjectCard;
