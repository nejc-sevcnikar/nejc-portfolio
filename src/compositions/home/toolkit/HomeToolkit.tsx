import { Chip } from "@/components/chip/Chip";
import { TitleAndValue } from "@/components/title-and-value/TitleAndValue";
import { useTranslation } from "@/hooks/useTranslation";
import classes from "./HomeToolkit.module.scss";

const toolkitGroups = [
	{
		key: "frontend",
		items: ["React", "Next.js", "TypeScript", "Angular", "SCSS"],
	},
	{
		key: "stateAndData",
		items: [
			"TanStack Query",
			"Redux Toolkit",
			"React Hook Form",
			"REST",
			"GraphQL",
		],
	},
	{
		key: "uiAndQuality",
		items: ["Tailwind CSS", "Radix UI", "Storybook", "Playwright", "Cypress"],
	},
] as const;

export const HomeToolkit = () => {
	const { t } = useTranslation();

	return (
		<div className={classes.root}>
			<TitleAndValue
				title={t.home.toolkit.eyebrow}
				titleType="eyebrow"
				value={
					<>
						{t.home.toolkit.title}
						<span className={classes.accent}>.</span>
					</>
				}
				valueType="h2"
				gap={14}
				styles={{ titleClass: classes.eyebrow, valueClass: classes.title }}
			/>
			<div className={classes.groups}>
				{toolkitGroups.map((group) => (
					<TitleAndValue
						key={group.key}
						title={t.home.toolkit.groups[group.key]}
						titleType="small"
						gap={12}
						styles={{ titleClass: classes.groupTitle }}
					>
						<div className={classes.chips}>
							{group.items.map((item) => (
								<Chip key={item} text={item} className={classes.chip} />
							))}
						</div>
					</TitleAndValue>
				))}
			</div>
		</div>
	);
};

export default HomeToolkit;
