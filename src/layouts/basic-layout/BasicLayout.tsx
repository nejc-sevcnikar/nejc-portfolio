import classNames from "classnames";
import type { CSSProperties, ReactNode } from "react";
import { Navigation } from "@/components/navigation/Navigation";
import Footer from "@/compositions/shared/footer/Footer";
import classes from "./BasicLayout.module.scss";

export interface BasicLayoutProps {
	children: ReactNode;
	className?: string;
	styles?: CSSProperties;
}

export const BasicLayout = ({
	children,
	className,
	styles,
}: BasicLayoutProps) => {
	return (
		<div className={classNames(classes.root, className)} style={styles}>
			<Navigation />
			<main className={classes.main}>{children}</main>
			<Footer />
		</div>
	);
};

export default BasicLayout;
