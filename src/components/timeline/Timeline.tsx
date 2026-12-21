import classNames from "classnames";
import { isValidElement, type ReactNode } from "react";
import classes from "./Timeline.module.scss";

export interface TimelineProps {
	items: ReactNode[];
	className?: string;
	styles?: {
		itemClass?: string;
	};
}

export const Timeline = ({ items, className, styles }: TimelineProps) => {
	return (
		<div className={classNames(classes.root, className)}>
			{items.map((item, index) => (
				<div
					key={isValidElement(item) && item.key != null ? item.key : index}
					className={classNames(classes.item, styles?.itemClass)}
				>
					<div className={classes.rail}>
						<div className={classes.dot} />
						<div className={classes.line} />
					</div>
					<div className={classes.content}>{item}</div>
				</div>
			))}
		</div>
	);
};

export default Timeline;
