import classNames from "classnames";
import type { ReactNode } from "react";
import classes from "./Toggle.module.scss";

export type ToggleSize = "default" | "large";

export interface ToggleOption {
	value: string;
	label: ReactNode;
}

export interface ToggleProps {
	options: ToggleOption[];
	value: string;
	onChange: (value: string) => void;
	size?: ToggleSize;
	className?: string;
}

export const Toggle = ({
	options,
	value,
	onChange,
	size = "default",
	className,
}: ToggleProps) => {
	return (
		<div className={classNames(classes.root, classes[size], className)}>
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					aria-pressed={option.value === value}
					onClick={() => onChange(option.value)}
				>
					{option.label}
				</button>
			))}
		</div>
	);
};

export default Toggle;
