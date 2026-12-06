export interface CodeIconProps {
	className?: string;
}

export const CodeIcon = ({ className }: CodeIconProps) => {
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
			<path d="m16 18 6-6-6-6" />
			<path d="m8 6-6 6 6 6" />
		</svg>
	);
};

export default CodeIcon;
