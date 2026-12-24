import { Link } from "@tanstack/react-router";
import classNames from "classnames";
import classes from "./Logo.module.scss";

export interface LogoProps {
	className?: string;
}

export const Logo = ({ className }: LogoProps) => {
	return (
		<Link
			to="/{-$locale}"
			params={(prev) => ({
				locale: prev.locale === "sl" ? "sl" : undefined,
			})}
			activeOptions={{ exact: true }}
			aria-label="Nejc Sevčnikar"
			className={classNames(classes.root, className)}
		>
			<span className={classes.mark}>NS</span>
			<span className={classes.name}>Nejc Sevčnikar</span>
		</Link>
	);
};

export default Logo;
