import { Link } from "@tanstack/react-router";
import classNames from "classnames";
import type { CSSProperties } from "react";
import { Chip } from "../chip/Chip";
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
						{category && <span className={classes.category}>{category}</span>}
						{role && <span className={classes.role}>{role}</span>}
					</div>
				)}
				<span className={classes.title}>{title}</span>
				<p className={classes.description}>{description}</p>
				{tags?.length ? (
					<div className={classes.tags}>
						{tags.map((tag) => (
							<Chip key={tag} text={tag} />
						))}
					</div>
				) : null}
				<Link className={classes.cta} to={to}>
					View case study →
				</Link>
			</div>
		</article>
	);
};

export default ProjectCard;
