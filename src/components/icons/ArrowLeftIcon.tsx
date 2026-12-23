export interface ArrowLeftIconProps {
	className?: string;
}

export const ArrowLeftIcon = ({ className }: ArrowLeftIconProps) => {
	return (
		<svg
			className={className}
			viewBox="0 0 24 24"
			width="1em"
			height="1em"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M19 12H5" />
			<path d="m12 19-7-7 7-7" />
		</svg>
	);
};

export default ArrowLeftIcon;
