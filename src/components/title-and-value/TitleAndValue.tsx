import classNames from "classnames";
import type { ReactNode } from "react";

import { Text, type TextType } from "../text/Text";
import styles from "./TitleAndValue.module.scss";

export interface TitleAndValueProps {
	title?: ReactNode;
	titleType?: TextType;
	value?: ReactNode;
	valueType?: TextType;
	className?: string;
	children?: ReactNode;
	styles?: {
		titleClass?: string;
		valueClass?: string;
	};
}

const hasContent = (content: ReactNode) => {
	if (typeof content === "string") {
		return content.trim().length > 0;
	}

	if (
		content === null ||
		content === undefined ||
		typeof content === "boolean"
	) {
		return false;
	}

	return true;
};

export const TitleAndValue = ({
	title = null,
	titleType = "h3",
	value = null,
	valueType = "body",
	className = "",
	children = null,
	styles: { titleClass, valueClass } = {},
}: TitleAndValueProps) => {
	const showTitle = hasContent(title);
	const showValue = hasContent(value);
	const showChildren = hasContent(children);

	if (!showTitle && !showValue && !showChildren) {
		return null;
	}

	return (
		<section className={classNames(styles.root, className)}>
			{showTitle ? (
				<Text type={titleType} className={classNames(titleClass)}>
					{title}
				</Text>
			) : null}
			{showValue ? (
				<Text type={valueType} className={classNames(valueClass)}>
					{value}
				</Text>
			) : null}
			{showChildren ? children : null}
		</section>
	);
};

export default TitleAndValue;
