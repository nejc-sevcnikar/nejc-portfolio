import classNames from "classnames";
import type { ReactNode } from "react";
import { Text } from "@/components/text/Text";
import classes from "./FormField.module.scss";

export interface FormFieldProps {
	label: string;
	htmlFor: string;
	children: ReactNode;
	className?: string;
}

export const FormField = ({
	label,
	htmlFor,
	children,
	className,
}: FormFieldProps) => {
	return (
		<div className={classNames(classes.root, className)}>
			<label htmlFor={htmlFor} className={classes.label}>
				<Text type="small">{label}</Text>
			</label>
			{children}
		</div>
	);
};

export default FormField;
