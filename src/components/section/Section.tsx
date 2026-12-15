import classNames from "classnames";
import type { CSSProperties, ReactNode } from "react";
import classes from "./Section.module.scss";

export type SectionBackgroundColor = "bg" | "surface" | "surface-alt" | "nav";

export interface SectionProps {
	backgroundColor?: SectionBackgroundColor;
	children: ReactNode;
	className?: string;
	styles?: CSSProperties;
}

export const Section = ({
	backgroundColor,
	children,
	className,
	styles,
}: SectionProps) => {
	return (
		<section
			className={classNames(
				classes.root,
				backgroundColor && classes[backgroundColor],
				className,
			)}
			style={styles}
		>
			<div className={classes.inner}>{children}</div>
		</section>
	);
};

export default Section;
