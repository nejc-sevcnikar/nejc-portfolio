import { Button } from "@/components/button/Button";
import { Chip } from "@/components/chip/Chip";
import { DownloadIcon } from "@/components/icons/DownloadIcon";
import { StatusDot } from "@/components/icons/StatusDot";
import { ProfileImage } from "@/components/profile-image/ProfileImage";
import { Section } from "@/components/section/Section";
import { Text } from "@/components/text/Text";
import { cvFiles, cvLinks } from "@/data/cv";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./Hero.module.scss";

export const Hero = () => {
	const { t, locale } = useTranslation();
	const prefix = locale === "sl" ? "/sl" : "";

	return (
		<Section backgroundColor="bg" className={classes.root}>
			<div className={classes.grid}>
				<div className={classes.copy}>
					<Chip
						color="olive"
						leadIcon={<StatusDot className={classes.dot} />}
						text={t.home.hero.badge}
					/>
					<Text type="h1" className={classes.title}>
						{t.home.hero.title}
						<span className={classes.highlight}>
							{t.home.hero.titleHighlight}
						</span>
					</Text>
					<Text type="lead" className={classes.lead}>
						{t.home.hero.lead}
					</Text>
					<div className={classes.actions}>
						<Button
							type="solid"
							color="primary"
							size="big"
							href={`${prefix}/contact`}
							text={t.home.hero.getInTouch}
							className={classes.button}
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
							className={classes.button}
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
									/>
								</span>
							))}
						</div>
					</div>
				</div>
				<ProfileImage
					title={t.home.hero.photoValue}
					value={t.home.hero.photoLabel}
					className={classes.photo}
				/>
			</div>
		</Section>
	);
};

export default Hero;
