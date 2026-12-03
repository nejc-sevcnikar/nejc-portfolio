import classNames from "classnames";
import type { MouseEventHandler, ReactNode } from "react";
import classes from "./Chip.module.scss";

export type ChipColor = "natural" | "olive" | "black" | "empty";

export interface ChipProps {
	color?: ChipColor;
	leadIcon?: ReactNode;
	trailingIcon?: ReactNode;
	text?: ReactNode;
	children?: ReactNode;
	className?: string;
	onClick?: MouseEventHandler<HTMLButtonElement>;
}

export const Chip = ({
	color = "natural",
	leadIcon,
	trailingIcon,
	text,
	children,
	className,
	onClick,
}: ChipProps) => {
	const Component = onClick ? "button" : "span";

	return (
		<Component
			type={onClick ? "button" : undefined}
			onClick={onClick}
			className={classNames(
				classes.root,
				classes[color],
				onClick && classes.clickable,
				className,
			)}
		>
			{leadIcon}
			{text}
			{children}
			{trailingIcon}
		</Component>
	);
};

export default Chip;
