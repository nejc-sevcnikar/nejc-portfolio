import classNames from "classnames";
import type { ReactNode } from "react";
import classes from "./Text.module.scss";

export type TextElement = "div" | "span" | "h1" | "p";

export type TextType =
	| "display"
	| "h1"
	| "h2-xl"
	| "h2"
	| "h2-sm"
	| "h3"
	| "stat"
	| "lead"
	| "card"
	| "body"
	| "ui"
	| "small"
	| "tag"
	| "eyebrow";

export interface TextProps {
	as?: TextElement;
	type?: TextType;
	children?: ReactNode;
	className?: string;
}

const typeClassName = {
	display: classes.display,
	h1: classes.h1,
	"h2-xl": classes.h2Xl,
	h2: classes.h2,
	"h2-sm": classes.h2Sm,
	h3: classes.h3,
	stat: classes.stat,
	lead: classes.lead,
	card: classes.card,
	body: classes.body,
	ui: classes.ui,
	small: classes.small,
	tag: classes.tag,
	eyebrow: classes.eyebrow,
} satisfies Record<TextType, string>;

export const Text = ({
	as: Component = "span",
	type = "body",
	children,
	className,
}: TextProps) => {
	return (
		<Component
			className={classNames(classes.root, typeClassName[type], className)}
		>
			{children}
		</Component>
	);
};

export default Text;
