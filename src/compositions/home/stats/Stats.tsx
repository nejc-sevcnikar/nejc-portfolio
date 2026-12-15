import classNames from "classnames";
import type { CSSProperties } from "react";
import { Section } from "@/components/section/Section";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./Stats.module.scss";

const stats = [
	{ value: "5+", label: "years" },
	{ value: "10", label: "products" },
	{ value: "3", label: "soleFrontend" },
	{ value: "B.Sc.", label: "degree" },
] as const;

export interface StatsProps {
	className?: string;
	styles?: CSSProperties;
}

const Stats = ({ className, styles }: StatsProps) => {
	const { t } = useTranslation();

	return (
		<Section
			backgroundColor="surface-alt"
			className={classNames(classes.root, className)}
			styles={styles}
		>
			<div className={classes.row}>
				{stats.map((stat) => (
					<TitleAndValue
						key={stat.value}
						title={stat.value}
						titleType="stat"
						value={t.stats[stat.label]}
						valueType="small"
						className={classes.stat}
						styles={{ valueClass: classes.label }}
					/>
				))}
			</div>
		</Section>
	);
};

export default Stats;
