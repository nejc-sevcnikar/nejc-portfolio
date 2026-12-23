import classNames from "classnames";
import type { ReactNode } from "react";
import { IconBox, type IconBoxColor } from "../icon-box/IconBox";
import { TitleAndValue } from "../title-and-value/TitleAndValue";
import classes from "./ContactRow.module.scss";

export interface ContactRowProps {
	icon: ReactNode;
	iconColor: IconBoxColor;
	title: string;
	value: string;
	href?: string;
	target?: string;
	rel?: string;
	className?: string;
}

export const ContactRow = ({
	icon,
	iconColor,
	title,
	value,
	href,
	target,
	rel,
	className,
}: ContactRowProps) => {
	const Component = href ? "a" : "div";

	return (
		<Component
			href={href}
			target={target}
			rel={rel}
			className={classNames(classes.root, className)}
		>
			<IconBox color={iconColor} icon={icon} />
			<TitleAndValue
				title={title}
				titleType="eyebrow"
				value={value}
				valueType="ui"
				gap={0}
				styles={{ titleClass: classes.label, valueClass: classes.value }}
			/>
		</Component>
	);
};

export default ContactRow;
