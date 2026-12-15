export interface LocalizedText {
	en: string;
	sl: string;
}

export type ProjectCategory =
	| "Fintech & Web3"
	| "Business"
	| "Edtech"
	| "Media & content";

export interface ProjectCategoryLabel {
	en: ProjectCategory;
	sl: string;
}

export interface LocalizedList {
	en: string[];
	sl: string[];
}

export interface ProjectContribution {
	title: LocalizedText;
	text: LocalizedText;
}

export interface ProjectPeriod {
	start?: string;
	text?: LocalizedText;
}

export interface ProjectFigmaLink {
	name: string;
	url: string;
}

export interface Project {
	id: string;
	name: LocalizedText;
	featured: boolean;
	company?: LocalizedText;
	category: ProjectCategoryLabel;
	type?: LocalizedText;
	role?: LocalizedText;
	roleShort?: LocalizedText;
	team?: LocalizedText;
	period?: ProjectPeriod;
	stack?: string[];
	summary: LocalizedText;
	cardDescription?: LocalizedText;
	overview?: LocalizedText;
	highlights?: LocalizedList;
	contributions?: ProjectContribution[];
	apps?: LocalizedText[];
	figma?: ProjectFigmaLink[];
	image: string;
	liveUrl?: string;
}

export const projectCategories: Record<ProjectCategory, ProjectCategoryLabel> =
	{
		"Fintech & Web3": {
			en: "Fintech & Web3",
			sl: "Fintech in Web3",
		},
		Business: {
			en: "Business",
			sl: "Poslovanje",
		},
		Edtech: {
			en: "Edtech",
			sl: "Edtech",
		},
		"Media & content": {
			en: "Media & content",
			sl: "Mediji in vsebine",
		},
	};

const equaleyes: LocalizedText = {
	en: "Equaleyes Solutions",
	sl: "Equaleyes Solutions",
};

const projectImage = "https://picsum.photos/seed/project/768/400";

export const projects: Project[] = [
	{
		id: "loyalty-stars",
		name: {
			en: "Loyalty Stars",
			sl: "Loyalty Stars",
		},
		featured: true,
		company: equaleyes,
		category: projectCategories["Fintech & Web3"],
		type: {
			en: "Blockchain loyalty platform",
			sl: "Platforma zvestobe na blockchainu",
		},
		role: {
			en: "Frontend developer, architecture",
			sl: "Frontend razvijalec, arhitektura",
		},
		roleShort: {
			en: "Architecture",
			sl: "Arhitektura",
		},
		team: {
			en: "2 frontend developers",
			sl: "2 frontend razvijalca",
		},
		stack: ["React", "Next.js", "TypeScript", "TanStack Query", "Axios"],
		summary: {
			en: "Blockchain-backed loyalty platform with a management app and a member app.",
			sl: "Platforma za programe zvestobe na tehnologiji blockchain z upravljavsko in člansko aplikacijo.",
		},
		cardDescription: {
			en: "Blockchain-backed loyalty platform with a management app and a customer-facing membership app.",
			sl: "Platforma za programe zvestobe na tehnologiji blockchain z upravljavsko aplikacijo in člansko aplikacijo za stranke.",
		},
		overview: {
			en: "Loyalty Stars lets businesses run loyalty programmes on top of a blockchain. Administrators and programme managers configure and run programmes in the management app, while members use a separate membership app to follow their membership. I worked on it from the initial setup, helping shape the frontend architecture and building interfaces for all three user groups, while coordinating frontend work with a second developer.",
			sl: "Loyalty Stars podjetjem omogoča izvajanje programov zvestobe na tehnologiji blockchain. Administratorji in vodje programov programe nastavijo in vodijo v upravljavski aplikaciji, člani pa v ločeni članski aplikaciji spremljajo svoje članstvo. Pri projektu sem sodeloval od začetne postavitve, pomagal sem oblikovati frontend arhitekturo in gradil vmesnike za vse tri skupine uporabnikov, frontend delo pa sem usklajeval z drugim razvijalcem.",
		},
		highlights: {
			en: [
				"Helped define the frontend architecture and set up both applications from scratch.",
				"Implemented authentication, middleware proxying and the API communication layer.",
				"Built complex interfaces for administrators, programme managers and members on a shared design system; split work with a second frontend developer and gave technical guidance.",
			],
			sl: [
				"Sooblikoval sem frontend arhitekturo in postavil obe aplikaciji od začetka.",
				"Implementiral sem avtentikacijo, middleware proxy in plast za komunikacijo z API-jem.",
				"Razvil sem kompleksne vmesnike za administratorje, vodje programov in člane na skupnem oblikovnem sistemu; delo sem usklajeval z drugim frontend razvijalcem in mu nudil tehnično podporo.",
			],
		},
		contributions: [
			{
				title: {
					en: "Architecture & setup",
					sl: "Arhitektura in postavitev",
				},
				text: {
					en: "Contributed to the frontend architecture and the initial setup of the applications.",
					sl: "Sodeloval sem pri frontend arhitekturi in začetni postavitvi aplikacij.",
				},
			},
			{
				title: {
					en: "Auth & API layer",
					sl: "Avtentikacija in API",
				},
				text: {
					en: "Implemented authentication, middleware proxying and API communication with TanStack Query and Axios.",
					sl: "Implementiral sem avtentikacijo, middleware proxy in komunikacijo z API-jem s TanStack Query in Axios.",
				},
			},
			{
				title: {
					en: "Complex interfaces",
					sl: "Kompleksni vmesniki",
				},
				text: {
					en: "Built interfaces for administrators, programme managers and loyalty members.",
					sl: "Razvil sem vmesnike za administratorje, vodje programov in člane programa zvestobe.",
				},
			},
			{
				title: {
					en: "Shared design system",
					sl: "Skupni oblikovni sistem",
				},
				text: {
					en: "Created reusable UI components and page compositions on a shared design system.",
					sl: "Ustvaril sem ponovno uporabne UI komponente in kompozicije strani na skupnem oblikovnem sistemu.",
				},
			},
			{
				title: {
					en: "Team coordination",
					sl: "Usklajevanje ekipe",
				},
				text: {
					en: "Split frontend tasks with another developer and gave technical guidance.",
					sl: "Frontend naloge sem razdelil z drugim razvijalcem in mu nudil tehnično podporo.",
				},
			},
		],
		apps: [
			{
				en: "Management app (administrators, programme managers)",
				sl: "Upravljavska aplikacija (administratorji, vodje programov)",
			},
			{
				en: "Membership app (members)",
				sl: "Članska aplikacija (člani)",
			},
		],
		figma: [
			{
				name: "LoyaltyStars End User",
				url: "https://www.figma.com/design/PLYArHJPijLar0Xr4wY281",
			},
			{
				name: "LoyaltyStars Admin",
				url: "https://www.figma.com/design/H5442zq74HaTNQIaLAlHp2",
			},
		],
		image: projectImage,
	},
	{
		id: "affilystars",
		name: {
			en: "AffilyStars",
			sl: "AffilyStars",
		},
		featured: true,
		company: equaleyes,
		category: projectCategories.Business,
		type: {
			en: "iGaming affiliate platform",
			sl: "Partnerska platforma za iGaming",
		},
		role: {
			en: "Frontend developer, admin interface",
			sl: "Frontend razvijalec, administrativni vmesnik",
		},
		roleShort: {
			en: "Major contributor",
			sl: "Ključni sodelavec",
		},
		team: {
			en: "Worked alongside one other frontend developer, with features divided between developers.",
			sl: "Delal sem skupaj z enim drugim frontend razvijalcem, funkcionalnosti pa sva si razdelila.",
		},
		period: {
			start: "2025-11-16",
		},
		stack: [
			"Next.js 16",
			"React 19",
			"TypeScript",
			"TanStack Query",
			"React Hook Form",
			"Recharts",
		],
		summary: {
			en: "Affiliate platform connecting iGaming brands with affiliates.",
			sl: "Platforma, ki povezuje iGaming znamke s partnerji.",
		},
		cardDescription: {
			en: "Affiliate marketing platform for iGaming brands: deals, campaign tracking and performance analytics.",
			sl: "Platforma partnerskega marketinga za iGaming znamke: dogovori, sledenje kampanjam in analitika uspešnosti.",
		},
		overview: {
			en: "An affiliate marketing platform for the iGaming industry, providing tools for managing commercial deals, tracking campaigns, analysing performance and configuring affiliate commissions.",
			sl: "Platforma partnerskega marketinga za iGaming panogo z orodji za upravljanje poslovnih dogovorov, sledenje kampanjam, analizo uspešnosti in nastavitev partnerskih provizij.",
		},
		highlights: {
			en: [
				"Built major parts of the admin interface: deal creation, templates, commission configuration and campaign tracking.",
				"Built analytics dashboards and data visualisations with Recharts, plus multi-step forms with dynamic fields and conditional validation.",
				"Implemented data fetching and caching with TanStack Query on top of reusable UI components.",
			],
			sl: [
				"Razvil sem velik del administracije: ustvarjanje dogovorov, predloge, nastavitve provizij in sledenje kampanjam.",
				"Izdelal sem analitične nadzorne plošče in vizualizacije podatkov z Recharts ter večkoračne obrazce z dinamičnimi polji in pogojnim preverjanjem.",
				"Pridobivanje in predpomnjenje podatkov sem uredil s TanStack Query na osnovi ponovno uporabnih UI komponent.",
			],
		},
		image: projectImage,
	},
	{
		id: "sideways",
		name: {
			en: "Sideways",
			sl: "Sideways",
		},
		featured: true,
		company: equaleyes,
		category: projectCategories.Edtech,
		type: {
			en: "Employee learning platform",
			sl: "Platforma za izobraževanje zaposlenih",
		},
		role: {
			en: "Sole frontend developer",
			sl: "Edini frontend razvijalec",
		},
		roleShort: {
			en: "Solo frontend",
			sl: "Samostojni frontend",
		},
		team: {
			en: "Sole frontend developer",
			sl: "Edini frontend razvijalec",
		},
		period: {
			start: "2020-10",
			text: {
				en: "Built during the student position, Oct 2020 – Oct 2021",
				sl: "Zgrajeno med študentskim delom, oktober 2020 – oktober 2021",
			},
		},
		stack: ["Angular", "TypeScript"],
		summary: {
			en: "Employee learning platform for training content, quizzes and progress tracking.",
			sl: "Platforma za izobraževanje zaposlenih, kvize in spremljanje napredka.",
		},
		cardDescription: {
			en: "Employee learning platform with quizzes, progress tracking and an infinite discussion canvas.",
			sl: "Platforma za izobraževanje zaposlenih s kvizi, spremljanjem napredka in neskončnim platnom za razpravo.",
		},
		overview: {
			en: "An interactive employee learning platform for distributing training materials and tracking progress. I developed the frontend, including an interactive canvas-based discussion experience.",
			sl: "Interaktivna platforma za izobraževanje zaposlenih za razdeljevanje izobraževalnih gradiv in spremljanje napredka. Razvil sem frontend, vključno z interaktivno izkušnjo razprave na platnu.",
		},
		highlights: {
			en: [
				"Built the frontend independently and owned implementation decisions, including an interactive infinite canvas with panning, zooming, dragging and dynamically positioned cards.",
			],
			sl: [
				"Samostojno sem razvil frontend in sprejemal odločitve o implementaciji, vključno z interaktivnim neskončnim platnom s premikanjem, povečavo, vlečenjem in dinamično postavljenimi karticami.",
			],
		},
		figma: [
			{
				name: "Sideways",
				url: "https://www.figma.com/design/IjSIACqRSGaK8qprsWpCd7",
			},
			{
				name: "Sideways Website",
				url: "https://www.figma.com/design/L2BxbyktPaE29QSJHdPUcZ",
			},
		],
		image: projectImage,
	},
	{
		id: "cbdc",
		name: {
			en: "CBDC Dashboard",
			sl: "CBDC Dashboard",
		},
		featured: true,
		company: equaleyes,
		category: projectCategories["Fintech & Web3"],
		type: {
			en: "Central bank digital currency",
			sl: "Digitalna valuta centralne banke",
		},
		role: {
			en: "Sole frontend developer",
			sl: "Edini frontend razvijalec",
		},
		roleShort: {
			en: "Solo frontend",
			sl: "Samostojni frontend",
		},
		team: {
			en: "Sole frontend developer",
			sl: "Edini frontend razvijalec",
		},
		stack: ["React", "Next.js", "TypeScript"],
		summary: {
			en: "Admin dashboard for a central bank digital currency.",
			sl: "Nadzorna plošča za digitalno valuto centralne banke.",
		},
		cardDescription: {
			en: "Admin dashboard for a central bank digital currency: minting and delegating funds to wallets.",
			sl: "Administrativna nadzorna plošča za digitalno valuto centralne banke: izdaja digitalne valute in dodeljevanje sredstev denarnicam.",
		},
		overview: {
			en: "A central bank digital currency management dashboard with administrative interfaces for issuing digital currency and delegating funds to designated wallets.",
			sl: "Upravljavska nadzorna plošča za digitalno valuto centralne banke z administrativnimi vmesniki za izdajo digitalne valute in dodeljevanje sredstev določenim denarnicam.",
		},
		highlights: {
			en: [
				"Sole frontend developer: built the interfaces for minting digital currency and delegating funds to wallets, integrated with backend APIs.",
			],
			sl: [
				"Edini frontend razvijalec: vmesniki za izdajo digitalne valute in dodeljevanje sredstev denarnicam, povezani z zalednimi API-ji.",
			],
		},
		figma: [
			{
				name: "CBDC",
				url: "https://www.figma.com/design/XpjPfW71ulkvxn0diBgPRr",
			},
			{
				name: "Identity CBDC Demo",
				url: "https://www.figma.com/design/P8q5NK1CjwxdbCXXjomehs",
			},
		],
		image: projectImage,
	},
	{
		id: "alert-key-generator",
		name: {
			en: "Alert Key Generator",
			sl: "Alert Key Generator",
		},
		featured: true,
		company: equaleyes,
		category: projectCategories["Fintech & Web3"],
		type: {
			en: "Blockchain governance",
			sl: "Upravljanje blockchain omrežja",
		},
		role: {
			en: "Sole frontend developer",
			sl: "Edini frontend razvijalec",
		},
		roleShort: {
			en: "Solo frontend",
			sl: "Samostojni frontend",
		},
		team: {
			en: "Sole frontend developer",
			sl: "Edini frontend razvijalec",
		},
		stack: [
			"React",
			"Next.js",
			"TypeScript",
			"TanStack Query",
			"Redux Toolkit",
			"Axios",
		],
		summary: {
			en: "Admin platform for blockchain network alerts and governance.",
			sl: "Administrativna platforma za opozorila in upravljanje blockchain omrežja.",
		},
		cardDescription: {
			en: "Admin platform for blockchain network alerts, governance workflows and role management.",
			sl: "Administrativna platforma za opozorila blockchain omrežja, postopke upravljanja in upravljanje vlog.",
		},
		overview: {
			en: "An administrative portal for blockchain network governance, providing interfaces for creating, reviewing and approving alerts, managing users and roles, and coordinating authorization workflows.",
			sl: "Administrativni portal za upravljanje blockchain omrežja z vmesniki za ustvarjanje, pregledovanje in odobritev opozoril, upravljanje uporabnikov in vlog ter usklajevanje postopkov avtorizacije.",
		},
		highlights: {
			en: [
				"Sole frontend developer: alert-request workflows for administrators and verifiers, plus user and role management.",
			],
			sl: [
				"Edini frontend razvijalec: postopki za zahtevke za opozorila za administratorje in preverjevalce ter upravljanje uporabnikov in vlog.",
			],
		},
		figma: [
			{
				name: "AKG",
				url: "https://www.figma.com/design/Q2mRoY0Il5aMewG0sJDXWo",
			},
		],
		image: projectImage,
	},
	{
		id: "libraro",
		name: {
			en: "Libraro",
			sl: "Libraro",
		},
		featured: false,
		company: equaleyes,
		category: projectCategories["Media & content"],
		role: {
			en: "Frontend Developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "Worked as a frontend developer within the project team.",
			sl: "Delal sem kot frontend razvijalec v projektni ekipi.",
		},
		stack: [
			"Next.js 14",
			"React",
			"TypeScript",
			"Redux Toolkit",
			"TanStack Query",
			"Radix UI",
			"NextUI",
		],
		summary: {
			en: "Literary platform for discovering, writing and publishing manuscripts, for readers, writers and partners.",
			sl: "Literarna platforma za bralce, pisce in partnerje.",
		},
		overview: {
			en: "A literary platform connecting readers, writers and publishing partners through manuscript discovery, publishing and reading experiences.",
			sl: "Literarna platforma, ki povezuje bralce, pisce in založniške partnerje prek odkrivanja rokopisov, objavljanja in bralne izkušnje.",
		},
		figma: [
			{
				name: "Libraro",
				url: "https://www.figma.com/design/6Ii9q9WmG3indbh6SO4SAa",
			},
		],
		image: projectImage,
	},
	{
		id: "e-cash",
		name: {
			en: "e-Cash",
			sl: "e-Cash",
		},
		featured: false,
		company: equaleyes,
		category: projectCategories["Fintech & Web3"],
		role: {
			en: "Frontend Developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "Shared frontend development approximately equally with another developer.",
			sl: "Frontend razvoj sem si približno enakomerno delil z drugim razvijalcem.",
		},
		stack: ["React", "Next.js", "TypeScript", "Progressive Web App"],
		summary: {
			en: "Progressive Web App proof of concept for managing funds and converting money into digital cash.",
			sl: "PWA prototip za digitalno gotovino.",
		},
		overview: {
			en: "A progressive web application proof of concept exploring digital cash workflows, from transferring funds into a digital balance to making purchases and converting funds back.",
			sl: "Prototip progresivne spletne aplikacije, ki raziskuje poteke digitalne gotovine, od prenosa sredstev v digitalno stanje do nakupov in pretvorbe sredstev nazaj.",
		},
		image: projectImage,
	},
	{
		id: "red-pill",
		name: {
			en: "Red Pill",
			sl: "Red Pill",
		},
		featured: false,
		company: equaleyes,
		category: projectCategories.Edtech,
		role: {
			en: "Frontend Developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "Shared frontend development approximately equally with another developer, who also worked on e-Cash.",
			sl: "Frontend razvoj sem si približno enakomerno delil z drugim razvijalcem, ki je sodeloval tudi pri e-Cash.",
		},
		stack: ["Angular", "TypeScript"],
		summary: {
			en: "Educational platform for colleges to organise competitions, events and student rewards.",
			sl: "Tekmovanja in nagrajevanje študentov.",
		},
		overview: {
			en: "An educational platform helping colleges organize student competitions and events while rewarding participation and achievements through a points-based system.",
			sl: "Izobraževalna platforma, s katero fakultete organizirajo študentska tekmovanja in dogodke ter nagrajujejo sodelovanje in dosežke s točkovnim sistemom.",
		},
		image: projectImage,
	},
	{
		id: "blare",
		name: {
			en: "Blare",
			sl: "Blare",
		},
		featured: false,
		company: equaleyes,
		category: projectCategories["Media & content"],
		role: {
			en: "Frontend Developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "Worked as part of a three-person team.",
			sl: "Delal sem v tričlanski ekipi.",
		},
		stack: ["Angular", "GraphQL"],
		summary: {
			en: "Experimental music-streaming platform with a pay-per-listen model.",
			sl: "Glasbena platforma s plačilom na poslušanje.",
		},
		overview: {
			en: "An experimental pay-per-listen music streaming application exploring an alternative approach to digital music consumption.",
			sl: "Eksperimentalna aplikacija za pretakanje glasbe s plačilom na poslušanje, ki raziskuje drugačen pristop k digitalni porabi glasbe.",
		},
		figma: [
			{
				name: "Blare",
				url: "https://www.figma.com/design/KQKXyChOZqJy5A3x5gAYsT",
			},
		],
		image: projectImage,
	},
	{
		id: "distrument",
		name: {
			en: "Distrument",
			sl: "Distrument",
		},
		featured: false,
		company: equaleyes,
		category: projectCategories["Fintech & Web3"],
		role: {
			en: "Frontend Developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "Frontend team contribution; exact team size unknown.",
			sl: "Prispevek frontend ekipe; natančna velikost ekipe ni znana.",
		},
		stack: ["Next.js"],
		summary: {
			en: "NFT marketplace for buying and selling digital assets.",
			sl: "Tržnica NFT.",
		},
		overview: {
			en: "A digital marketplace focused on NFTs, providing an interface for users to explore and interact with digital assets.",
			sl: "Digitalna tržnica, osredotočena na NFT, z vmesnikom za raziskovanje digitalnih sredstev in interakcijo z njimi.",
		},
		image: projectImage,
	},
];
