export interface CheckCircleIconProps {
	className?: string;
}

export const CheckCircleIcon = ({ className }: CheckCircleIconProps) => {
	return (
		<svg
			className={className}
			viewBox="0 0 24 24"
			width="1em"
			height="1em"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.4"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="10" />
			<path d="m16 9-5.5 5.5L8 12" />
		</svg>
	);
};

export default CheckCircleIcon;
