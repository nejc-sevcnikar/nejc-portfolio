import classNames from "classnames";
import type { ReactNode } from "react";
import { Text } from "../text/Text";
import classes from "./SectionHeading.module.scss";

export interface SectionHeadingProps {
	eyebrow: string;
	title: string;
	action?: ReactNode;
	className?: string;
}

export const SectionHeading = ({
	eyebrow,
	title,
	action,
	className,
}: SectionHeadingProps) => {
	return (
		<div className={classNames(classes.root, className)}>
			<div className={classes.copy}>
				<Text type="eyebrow" className={classes.eyebrow}>
					{eyebrow}
				</Text>
				<h2 className={classes.title}>{title}</h2>
			</div>
			{action}
		</div>
	);
};

export default SectionHeading;
