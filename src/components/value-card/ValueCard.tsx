import classNames from "classnames";
import type { CSSProperties, ReactNode } from "react";
import { Text } from "../text/Text";
import classes from "./ValueCard.module.scss";

export interface ValueCardProps {
	title: string;
	description: string;
	icon?: ReactNode;
	className?: string;
	styles?: CSSProperties;
}

export const ValueCard = ({
	title,
	description,
	icon,
	className,
	styles,
}: ValueCardProps) => {
	return (
		<article className={classNames(classes.root, className)} style={styles}>
			{icon ? <div className={classes.slot}>{icon}</div> : null}
			<Text type="h3" className={classes.title}>
				{title}
			</Text>
			<Text type="ui" className={classes.description}>
				{description}
			</Text>
		</article>
	);
};

export default ValueCard;
