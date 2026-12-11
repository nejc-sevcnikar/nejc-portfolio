import { Link } from "@tanstack/react-router";
import classNames from "classnames";
import { type CSSProperties, useState } from "react";
import { Button } from "../button/Button";
import { IconBox } from "../icon-box/IconBox";
import { MenuIcon } from "../icons/MenuIcon";
import { Logo } from "../logo/Logo";
import { Text } from "../text/Text";
import { Toggle } from "../toggle/Toggle";
import classes from "./Navigation.module.scss";

export interface NavigationProps {
	className?: string;
	styles?: CSSProperties;
	onMenuClick?: () => void;
}

export const Navigation = ({
	className,
	styles,
	onMenuClick,
}: NavigationProps) => {
	const [language, setLanguage] = useState("en");

	return (
		<header className={classNames(classes.root, className)} style={styles}>
			<div className={classes.inner}>
				<Logo />
				<nav className={classes.links}>
					<Link
						to="/"
						className={classes.link}
						activeOptions={{ exact: true }}
						activeProps={{ className: classes.active }}
					>
						<Text type="ui">Home</Text>
					</Link>
					<a className={classes.link} href="/about">
						<Text type="ui">About</Text>
					</a>
					<a className={classes.link} href="/experience">
						<Text type="ui">Experience</Text>
					</a>
					<a className={classes.link} href="/projects">
						<Text type="ui">Projects</Text>
					</a>
					<a className={classes.link} href="/contact">
						<Text type="ui">Contact</Text>
					</a>
				</nav>
				<div className={classes.actions}>
					<Toggle
						options={[
							{ value: "en", label: "EN" },
							{ value: "sl", label: "SL" },
						]}
						value={language}
						onChange={setLanguage}
					/>
					<Button
						type="solid"
						color="primary"
						size="small"
						href="/contact"
						text="Hire me"
					/>
				</div>
				<IconBox
					className={classes.menu}
					icon={<MenuIcon />}
					label="Open menu"
					onClick={() => onMenuClick?.()}
				/>
			</div>
		</header>
	);
};

export default Navigation;
