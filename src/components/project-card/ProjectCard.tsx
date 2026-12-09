import classNames from "classnames";
import type { CSSProperties } from "react";
import { Button } from "../button/Button";
import { Chip } from "../chip/Chip";
import { Text } from "../text/Text";
import classes from "./ProjectCard.module.scss";

export interface ProjectCardProps {
	image?: string;
	title: string;
	description: string;
	category?: string;
	role?: string;
	tags?: string[];
	to: string;
	className?: string;
	styles?: CSSProperties;
}

export const ProjectCard = ({
	image = "https://picsum.photos/seed/project/768/400",
	title,
	description,
	category,
	role,
	tags,
	to,
	className,
	styles,
}: ProjectCardProps) => {
	return (
		<article className={classNames(classes.root, className)} style={styles}>
			<img className={classes.image} src={image} alt={title} />
			<div className={classes.body}>
				{(category || role) && (
					<div className={classes.kicker}>
						{category && (
							<Text type="tag" className={classes.category}>
								{category}
							</Text>
						)}
						{role && (
							<Text type="tag" className={classes.role}>
								{role}
							</Text>
						)}
					</div>
				)}
				<Text type="h3" className={classes.title}>
					{title}
				</Text>
				<Text type="ui" className={classes.description}>
					{description}
				</Text>
				{tags?.length ? (
					<div className={classes.tags}>
						{tags.map((tag) => (
							<Chip key={tag} text={tag} />
						))}
					</div>
				) : null}
				<Button
					type="link"
					color="dark"
					href={to}
					text="View case study"
					trailingIcon="→"
					className={classes.cta}
				/>
			</div>
		</article>
	);
};

export default ProjectCard;
