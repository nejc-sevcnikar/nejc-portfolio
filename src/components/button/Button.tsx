import classNames from "classnames";
import type { MouseEventHandler, ReactNode } from "react";
import classes from "./Button.module.scss";

export type ButtonType = "solid" | "outlined" | "link" | "icon" | "nav";
export type ButtonColor = "primary" | "dark" | "light";
export type ButtonSize = "big" | "small";

export interface ButtonProps {
	type?: ButtonType;
	color?: ButtonColor;
	size?: ButtonSize;
	active?: boolean;
	leadIcon?: ReactNode;
	trailingIcon?: ReactNode;
	text?: string;
	children?: ReactNode;
	className?: string;
	href?: string;
	onClick?: MouseEventHandler;
	disabled?: boolean;
}

export const Button = ({
	type = "solid",
	color = "primary",
	size = "big",
	active,
	leadIcon,
	trailingIcon,
	text,
	children,
	className,
	href,
	onClick,
	disabled,
}: ButtonProps) => {
	const Component = href ? "a" : "button";

	return (
		<Component
			href={href}
			onClick={onClick}
			disabled={disabled}
			type={href ? undefined : "button"}
			className={classNames(
				classes.root,
				classes[type],
				classes[color],
				classes[size],
				active && classes.active,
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

export default Button;
