import classNames from "classnames";
import type { MouseEventHandler, ReactNode } from "react";
import { Text } from "../text/Text";
import classes from "./Button.module.scss";

export type ButtonType =
	| "solid"
	| "outlined"
	| "link"
	| "icon"
	| "nav"
	| "menu";
export type ButtonColor = "primary" | "dark" | "light";
export type ButtonSize = "big" | "small";

export interface ButtonProps {
	type?: ButtonType;
	color?: ButtonColor;
	size?: ButtonSize;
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
				className,
			)}
		>
			{leadIcon}
			{type === "menu" ? <Text type="h3">{text}</Text> : text}
			{children}
			{trailingIcon}
		</Component>
	);
};

export default Button;
