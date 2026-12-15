import classNames from "classnames";
import type { ReactNode } from "react";
import { Text, type TextType } from "../text/Text";
import classes from "./TitleAndValue.module.scss";

export type TitleAndValueType = "default" | "cta";

export interface TitleAndValueProps {
	title: ReactNode;
	titleType?: TextType;
	value?: ReactNode;
	valueType?: TextType;
	type?: TitleAndValueType;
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
	type = "default",
	className,
	children,
	gap = 12,
	styles,
}: TitleAndValueProps) => {
	return (
		<section
			className={classNames(classes.root, classes[type], className)}
			style={{ gap }}
		>
			<Text
				type={titleType}
				className={classNames(classes.title, styles?.titleClass)}
			>
				{title}
			</Text>
			{value ? (
				<Text
					type={valueType}
					className={classNames(classes.value, styles?.valueClass)}
				>
					{value}
				</Text>
			) : null}
			{children}
		</section>
	);
};

export default TitleAndValue;
