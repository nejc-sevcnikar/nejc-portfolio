import classNames from "classnames";
import { type CSSProperties, type ReactNode, useState } from "react";
import { Text } from "../text/Text";
import { TitleAndValue } from "../title-and-value/TitleAndValue";
import classes from "./ProfileImage.module.scss";

export interface ProfileImageProps {
	src?: string;
	alt?: string;
	title?: ReactNode;
	value?: ReactNode;
	className?: string;
	width?: number;
	aspectRatio?: string;
}

export const ProfileImage = ({
	src = "https://picsum.photos/id/1005/800/900",
	alt,
	title,
	value,
	className,
	width = 512,
	aspectRatio = "8 / 9",
}: ProfileImageProps) => {
	const [failed, setFailed] = useState(false);

	return (
		<div
			className={classNames(classes.root, className)}
			style={
				{
					"--profile-image-width": `${width}px`,
					"--profile-image-aspect-ratio": aspectRatio,
				} as CSSProperties
			}
		>
			{failed ? (
				<div className={classes.fallback}>
					<Text className={classes.fallbackLabel}>Photo unavailable</Text>
				</div>
			) : (
				<img
					className={classes.image}
					src={src}
					alt={alt}
					ref={(node) => {
						if (node?.complete && node.naturalWidth === 0) {
							setFailed(true);
						}
					}}
					onError={() => setFailed(true)}
				/>
			)}
			{title ? (
				<TitleAndValue
					className={classes.badge}
					title={title}
					titleType="h3"
					value={value}
					valueType="small"
					styles={{
						titleClass: classes.badgeTitle,
						valueClass: classes.badgeValue,
					}}
				/>
			) : null}
		</div>
	);
};

export default ProfileImage;
