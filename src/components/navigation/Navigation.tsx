import { useLocation, useNavigate } from "@tanstack/react-router";
import classNames from "classnames";
import { type CSSProperties, useEffect, useState } from "react";
import { cvFiles, cvLinks } from "@/data/cv";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "../button/Button";
import { Drawer } from "../drawer/Drawer";
import { IconBox } from "../icon-box/IconBox";
import { CloseIcon } from "../icons/CloseIcon";
import { DownloadIcon } from "../icons/DownloadIcon";
import { MenuIcon } from "../icons/MenuIcon";
import { Logo } from "../logo/Logo";
import { Text } from "../text/Text";
import { Toggle } from "../toggle/Toggle";
import classes from "./Navigation.module.scss";

const links = [
	{ key: "home", href: "/" },
	{ key: "about", href: "/about" },
	{ key: "experience", href: "/experience" },
	{ key: "projects", href: "/projects" },
	{ key: "contact", href: "/contact" },
] as const;

const languageOptions = [
	{ value: "en", label: "EN" },
	{ value: "sl", label: "SL" },
];

const email = "nejc.sevcnikar.work@gmail.com";

export interface NavigationProps {
	className?: string;
	styles?: CSSProperties;
}

export const Navigation = ({ className, styles }: NavigationProps) => {
	const { t, locale } = useTranslation();
	const navigate = useNavigate();
	const pathname = useLocation({ select: (location) => location.pathname });
	const prefix = locale === "sl" ? "/sl" : "";
	const [open, setOpen] = useState(false);
	const navLinks = links.map((link) => ({
		...link,
		href: link.href === "/" ? prefix || "/" : `${prefix}${link.href}`,
	}));
	const changeLocale = (value: string) => {
		navigate({
			to: ".",
			params: (prev) => ({
				...prev,
				locale: value === "en" ? undefined : value,
			}),
		});
	};

	useEffect(() => {
		document.body.style.overflow = open ? "hidden" : "";

		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);

	return (
		<header className={classNames(classes.root, className)} style={styles}>
			<div className={classes.inner}>
				<Logo />
				<nav className={classes.links}>
					{navLinks.map((link) => (
						<Button
							key={link.key}
							type="nav"
							href={link.href}
							text={t.nav[link.key]}
							className={pathname === link.href ? classes.active : undefined}
						/>
					))}
				</nav>
				<div className={classes.actions}>
					<Toggle
						options={languageOptions}
						value={locale}
						onChange={changeLocale}
					/>
					<Button
						type="solid"
						color="primary"
						size="small"
						href={`${prefix}/contact`}
						text={t.hireMe}
					/>
				</div>
				<IconBox
					className={classes.menu}
					icon={open ? <CloseIcon /> : <MenuIcon />}
					label={open ? t.closeMenu : t.openMenu}
					onClick={() => setOpen(!open)}
				/>
			</div>
			<Drawer open={open} className={classes.drawer}>
				<nav>
					{navLinks.map((link) => (
						<Button
							key={link.key}
							type="menu"
							href={link.href}
							text={t.nav[link.key]}
							className={pathname === link.href ? classes.active : undefined}
							onClick={() => setOpen(false)}
						/>
					))}
				</nav>
				<div className={classes.footer}>
					<div className={classes.language}>
						<Text type="ui">{t.language}</Text>
						<Toggle
							size="large"
							options={languageOptions}
							value={locale}
							onChange={changeLocale}
						/>
					</div>
					<Button
						type="solid"
						color="primary"
						size="big"
						href={`${prefix}/contact`}
						text={t.hireMe}
						className={classes.hire}
						onClick={() => setOpen(false)}
					/>
					<Button
						type="outlined"
						color="dark"
						size="big"
						href={locale === "sl" ? cvFiles.sl : cvFiles.en}
						target="_blank"
						rel="noopener noreferrer"
						leadIcon={<DownloadIcon />}
						text={t.downloadCv}
						className={classes.download}
						onClick={() => setOpen(false)}
					/>
					<div className={classes.cvMeta}>
						<Text type="small">{t.cvPdf} ·</Text>
						{cvLinks.map((item) => (
							<span key={item.key} className={classes.cvItem}>
								<Button
									type="link"
									color="dark"
									size="small"
									href={item.href}
									target="_blank"
									rel="noopener noreferrer"
									text={item.label}
									className={classes.cvLink}
									onClick={() => setOpen(false)}
								/>
							</span>
						))}
					</div>
					<div className={classes.meta}>
						<Text type="small">{email}</Text>
						<Text type="small">{t.location}</Text>
					</div>
				</div>
			</Drawer>
		</header>
	);
};

export default Navigation;
