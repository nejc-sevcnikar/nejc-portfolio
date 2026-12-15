import classNames from "classnames";
import type { CSSProperties, ReactNode } from "react";
import classes from "./Drawer.module.scss";

export interface DrawerProps {
	open: boolean;
	side?: "left" | "right";
	children?: ReactNode;
	className?: string;
	styles?: CSSProperties;
}

export const Drawer = ({
	open,
	side = "right",
	children,
	className,
	styles,
}: DrawerProps) => {
	return (
		<div
			className={classNames(
				classes.root,
				classes[side],
				open && classes.open,
				className,
			)}
			style={styles}
			aria-hidden={open ? undefined : true}
			inert={open ? undefined : true}
		>
			{children}
		</div>
	);
};

export default Drawer;
