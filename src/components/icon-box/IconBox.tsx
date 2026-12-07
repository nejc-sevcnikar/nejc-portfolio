import classNames from "classnames";
import type { MouseEventHandler, ReactNode } from "react";
import classes from "./IconBox.module.scss";

export type IconBoxColor =
	| "natural"
	| "olive"
	| "terracotta"
	| "neutral"
	| "red";

export interface IconBoxProps {
	icon: ReactNode;
	color?: IconBoxColor;
	onClick?: MouseEventHandler<HTMLButtonElement>;
	className?: string;
	label?: string;
}

export const IconBox = ({
	icon,
	color = "natural",
	onClick,
	className,
	label,
}: IconBoxProps) => {
	const Component = onClick ? "button" : "span";

	return (
		<Component
			type={onClick ? "button" : undefined}
			onClick={onClick}
			aria-label={label}
			className={classNames(classes.root, classes[color], className)}
		>
			{icon}
		</Component>
	);
};

export default IconBox;
