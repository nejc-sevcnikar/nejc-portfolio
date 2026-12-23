import classNames from "classnames";
import { Chip } from "../chip/Chip";
import classes from "./FilterBar.module.scss";

export interface FilterOption<T extends string = string> {
	value: T;
	label: string;
	count?: number;
}

export interface FilterBarProps<T extends string = string> {
	options: FilterOption<T>[];
	value: T;
	onChange: (value: T) => void;
	className?: string;
}

export const FilterBar = <T extends string = string>({
	options,
	value,
	onChange,
	className,
}: FilterBarProps<T>) => {
	return (
		<div className={classNames(classes.root, className)}>
			{options.map((option) => (
				<Chip
					key={option.value}
					color={value === option.value ? "black" : "empty"}
					onClick={() => onChange(option.value)}
					className={classNames(
						classes.pill,
						value === option.value && classes.active,
					)}
				>
					{option.label}
					{option.count !== undefined && (
						<span className={classes.count}> · {option.count}</span>
					)}
				</Chip>
			))}
		</div>
	);
};

export default FilterBar;
