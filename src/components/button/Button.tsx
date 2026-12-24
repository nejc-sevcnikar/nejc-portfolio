import { Link } from "@tanstack/react-router";
import classNames from "classnames";
import type { MouseEventHandler, ReactNode } from "react";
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
	target?: string;
	rel?: string;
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
	target,
	rel,
	onClick,
	disabled,
}: ButtonProps) => {
	const Component =
		href?.startsWith("/") && !href.startsWith("/cv/") && target !== "_blank"
			? Link
			: href
				? "a"
				: "button";

	return (
		<Component
			to={Component === Link ? href : undefined}
			href={Component === Link ? undefined : href}
			target={target}
			rel={rel}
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
			{text}
			{children}
			{trailingIcon}
		</Component>
	);
};

export default Button;
