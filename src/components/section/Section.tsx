import classNames from "classnames";
import type { CSSProperties, ReactNode } from "react";
import classes from "./Section.module.scss";

export type SectionType = "default" | "band";

export interface SectionProps {
	type?: SectionType;
	children?: ReactNode;
	className?: string;
	styles?: CSSProperties;
}

export const Section = ({
	type,
	children,
	className,
	styles,
}: SectionProps) => {
	return (
		<section
			className={classNames(classes.root, type && classes[type], className)}
			style={styles}
		>
			<div className={classes.inner}>{children}</div>
		</section>
	);
};

export default Section;
