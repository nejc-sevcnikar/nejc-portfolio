import classNames from "classnames";
import type { CSSProperties } from "react";
import NotFound from "@/compositions/shared/not-found/NotFound";
import { BasicLayout } from "@/layouts/basic-layout/BasicLayout";
import classes from "./NotFoundLayout.module.scss";

export interface NotFoundLayoutProps {
	className?: string;
	styles?: CSSProperties;
}

export const NotFoundLayout = ({ className, styles }: NotFoundLayoutProps) => {
	return (
		<BasicLayout
			className={classNames(classes.root, className)}
			styles={styles}
		>
			<NotFound />
		</BasicLayout>
	);
};

export default NotFoundLayout;
