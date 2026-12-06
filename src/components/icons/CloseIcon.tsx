export interface CloseIconProps {
	className?: string;
}

export const CloseIcon = ({ className }: CloseIconProps) => {
	return (
		<svg
			className={className}
			viewBox="0 0 24 24"
			width="1em"
			height="1em"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M18 6 6 18" />
			<path d="m6 6 12 12" />
		</svg>
	);
};

export default CloseIcon;
