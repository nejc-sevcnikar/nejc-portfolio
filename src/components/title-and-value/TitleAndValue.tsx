import classNames from "classnames";
import type { ReactNode } from "react";

import { Text, type TextType } from "../text/Text";
import styles from "./TitleAndValue.module.scss";

export interface TitleAndValueProps {
	title: ReactNode;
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

export const TitleAndValue = ({
	title = null,
	titleType = "h3",
	value = null,
	valueType = "body",
	className = "",
	children = null,
	styles: { titleClass, valueClass } = {},
}: TitleAndValueProps) => {
	return (
		<section className={classNames(styles.root, className)}>
			<Text type={titleType} className={classNames(titleClass)}>
				{title}
			</Text>
			{value ? (
				<Text type={valueType} className={classNames(valueClass)}>
					{value}
				</Text>
			) : null}
			{children ? children : null}
		</section>
	);
};

export default TitleAndValue;
