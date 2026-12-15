import { Button } from "@/components/button/Button";
import { Chip } from "@/components/chip/Chip";
import { StatusDot } from "@/components/icons/StatusDot";
import { ProfileImage } from "@/components/profile-image/ProfileImage";
import { Section } from "@/components/section/Section";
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
					<h1 className={classes.title}>
						{t.home.hero.title}
						<span className={classes.highlight}>
							{t.home.hero.titleHighlight}
						</span>
					</h1>
					<p className={classes.lead}>{t.home.hero.lead}</p>
					<div className={classes.actions}>
						<Button
							type="solid"
							color="primary"
							size="big"
							href={`${prefix}/contact`}
							text={t.home.hero.getInTouch}
							className={classes.button}
						/>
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
