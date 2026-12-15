import classNames from "classnames";
import type { ReactNode } from "react";
import { Text, type TextType } from "../text/Text";
import classes from "./TitleAndValue.module.scss";

export interface TitleAndValueProps {
	title: ReactNode;
	titleType?: TextType;
	value?: ReactNode;
	valueType?: TextType;
	className?: string;
	children?: ReactNode;
	gap?: number;
	styles?: {
		titleClass?: string;
		valueClass?: string;
	};
}

export const TitleAndValue = ({
	title,
	titleType = "h3",
	value,
	valueType = "body",
	className,
	children,
	gap = 12,
	styles,
}: TitleAndValueProps) => {
	return (
		<section className={classNames(classes?.root, className)} style={{ gap }}>
			<Text type={titleType} className={styles?.titleClass}>
				{title}
			</Text>
			{value ? (
				<Text type={valueType} className={styles?.valueClass}>
					{value}
				</Text>
			) : null}
			{children}
		</section>
	);
};

export default TitleAndValue;
