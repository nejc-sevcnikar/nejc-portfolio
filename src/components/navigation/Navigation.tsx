import { useLocation } from "@tanstack/react-router";
import classNames from "classnames";
import { type CSSProperties, useState } from "react";
import { Button } from "../button/Button";
import { IconBox } from "../icon-box/IconBox";
import { MenuIcon } from "../icons/MenuIcon";
import { Logo } from "../logo/Logo";
import { Toggle } from "../toggle/Toggle";
import classes from "./Navigation.module.scss";

const links = [
	{ href: "/", text: "Home" },
	{ href: "/about", text: "About" },
	{ href: "/experience", text: "Experience" },
	{ href: "/projects", text: "Projects" },
	{ href: "/contact", text: "Contact" },
];

const languageOptions = [
	{ value: "en", label: "EN" },
	{ value: "sl", label: "SL" },
];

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
	const pathname = useLocation({ select: (location) => location.pathname });

	return (
		<header className={classNames(classes.root, className)} style={styles}>
			<div className={classes.inner}>
				<Logo />
				<nav className={classes.links}>
					{links.map((link) => (
						<Button
							key={link.href}
							type="nav"
							href={link.href}
							text={link.text}
							className={pathname === link.href ? classes.active : undefined}
						/>
					))}
				</nav>
				<div className={classes.actions}>
					<Toggle
						options={languageOptions}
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
