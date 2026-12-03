export interface StatusDotProps {
	className?: string;
}

export const StatusDot = ({ className }: StatusDotProps) => {
	return (
		<svg
			className={className}
			viewBox="0 0 16 16"
			width="16"
			height="16"
			aria-hidden="true"
		>
			<circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.18" />
			<circle cx="8" cy="8" r="4" fill="currentColor" />
		</svg>
	);
};

export default StatusDot;
