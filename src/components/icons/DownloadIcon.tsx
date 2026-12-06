export interface DownloadIconProps {
	className?: string;
}

export const DownloadIcon = ({ className }: DownloadIconProps) => {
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
			<path d="M12 15V3" />
			<path d="m7 10 5 5 5-5" />
			<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
		</svg>
	);
};

export default DownloadIcon;
