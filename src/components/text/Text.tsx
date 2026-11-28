import classNames from "classnames";
import type { ReactNode } from "react";

import styles from "./Text.module.scss";

export type TextElement = "div" | "span";

/** Named typography styles derived from the tokens in `src/styles.css`. */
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
	display: styles.display,
	h1: styles.h1,
	"h2-xl": styles.h2Xl,
	h2: styles.h2,
	"h2-sm": styles.h2Sm,
	h3: styles.h3,
	stat: styles.stat,
	lead: styles.lead,
	card: styles.card,
	body: styles.body,
	ui: styles.ui,
	small: styles.small,
	tag: styles.tag,
	eyebrow: styles.eyebrow,
} satisfies Record<TextType, string>;

export const Text = ({
	as: Component = "span",
	type = "body",
	children = null,
	className = "",
}: TextProps) => {
	return (
		<Component
			className={classNames(styles.root, typeClassName[type], className)}
		>
			{children}
		</Component>
	);
};

export default Text;
