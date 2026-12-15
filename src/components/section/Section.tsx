import classNames from "classnames";
import type { ReactNode } from "react";
import classes from "./Section.module.scss";

export type SectionBackgroundColor = "bg" | "surface" | "surface-alt" | "nav";

export interface SectionProps {
	backgroundColor?: SectionBackgroundColor;
	children: ReactNode;
	className?: string;
	styles?: {
		innerClass?: string;
	};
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
		>
			<div className={classNames(classes.inner, styles?.innerClass)}>
				{children}
			</div>
		</section>
	);
};

export default Section;
