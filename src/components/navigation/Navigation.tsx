import { useLocation, useNavigate } from "@tanstack/react-router";
import classNames from "classnames";
import type { CSSProperties } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "../button/Button";
import { IconBox } from "../icon-box/IconBox";
import { MenuIcon } from "../icons/MenuIcon";
import { Logo } from "../logo/Logo";
import { Toggle } from "../toggle/Toggle";
import classes from "./Navigation.module.scss";

const links = [
	{ key: "home", href: "/" },
	{ key: "about", href: "/about" },
	{ key: "experience", href: "/experience" },
	{ key: "projects", href: "/projects" },
	{ key: "contact", href: "/contact" },
] as const;

const languageOptions = [{ value: "en" }, { value: "sl" }] as const;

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
	const { t, locale } = useTranslation();
	const navigate = useNavigate();
	const pathname = useLocation({ select: (location) => location.pathname });

	return (
		<header className={classNames(classes.root, className)} style={styles}>
			<div className={classes.inner}>
				<Logo />
				<nav className={classes.links}>
					{links.map((link) => {
						const href =
							locale === "sl"
								? `/sl${link.href === "/" ? "" : link.href}`
								: link.href;

						return (
							<Button
								key={link.key}
								type="nav"
								href={href}
								text={t.nav[link.key]}
								className={pathname === href ? classes.active : undefined}
							/>
						);
					})}
				</nav>
				<div className={classes.actions}>
					<Toggle
						options={languageOptions.map((option) => ({
							value: option.value,
							label: t.language[option.value],
						}))}
						value={locale}
						onChange={(value) => {
							navigate({
								to: ".",
								params: (prev) => ({
									...prev,
									locale: value === "en" ? undefined : value,
								}),
							});
						}}
					/>
					<Button
						type="solid"
						color="primary"
						size="small"
						href={locale === "sl" ? "/sl/contact" : "/contact"}
						text={t.hireMe}
					/>
				</div>
				<IconBox
					className={classes.menu}
					icon={<MenuIcon />}
					label={t.openMenu}
					onClick={() => onMenuClick?.()}
				/>
			</div>
		</header>
	);
};

export default Navigation;
