export const cvFiles = {
	en: "/cv/nejc-sevcnikar-cv-en.pdf",
	sl: "/cv/nejc-sevcnikar-cv-sl.pdf",
	us: "/cv/nejc-sevcnikar-resume-us.pdf",
} as const;

export const cvLinks = [
	{ key: "en", label: "EN", href: cvFiles.en },
	{ key: "sl", label: "SL", href: cvFiles.sl },
	{ key: "us", label: "US", href: cvFiles.us },
] as const;
