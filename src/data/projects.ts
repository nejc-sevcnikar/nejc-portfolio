export interface LocalizedText {
	en: string;
	sl: string;
}

export type ProjectCategory =
	| "Fintech & Web3"
	| "Business"
	| "Edtech"
	| "Media & content";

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

export interface Project {
	id: string;
	name: string;
	company: LocalizedText;
	category: ProjectCategory;
	type?: LocalizedText;
	role: LocalizedText;
	roleShort?: LocalizedText;
	team: LocalizedText;
	period?: ProjectPeriod;
	stack: string[];
	summary: LocalizedText;
	overviewTitle: LocalizedText;
	overview: LocalizedText;
	highlights?: LocalizedList;
	contributions: ProjectContribution[];
	apps?: LocalizedText[];
	cardImage: string;
	image: string;
	isMobile?: boolean;
}

const equaleyes: LocalizedText = {
	en: "Equaleyes Solutions",
	sl: "Equaleyes Solutions",
};

// const projectImage = "https://picsum.photos/seed/project/768/400";

export const projects: Project[] = [
	{
		id: "loyalty-stars",
		name: "Loyalty Stars",
		company: equaleyes,
		category: "Fintech & Web3",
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
		stack: [
			"React",
			"Next.js",
			"TypeScript",
			"TanStack Query",
			"Axios",
			"Storybook",
		],
		summary: {
			en: "A blockchain-backed loyalty ecosystem with two applications: a business management platform for administrators and programme managers, and a membership app for customers.",
			sl: "Ekosistem zvestobe na tehnologiji blockchain z dvema aplikacijama: poslovno upravljavsko platformo za administratorje in vodje programov ter člansko aplikacijo za stranke.",
		},
		overviewTitle: {
			en: "Two apps, three audiences, one design system",
			sl: "Dve aplikaciji, tri skupine uporabnikov, en oblikovni sistem",
		},
		overview: {
			en: "Loyalty Stars lets businesses run blockchain-backed loyalty programmes, covering programme administration, members, Stars tokens, funds, tiers, actions and rewards. Administrators and programme managers operate the business management platform, while customers use a separate membership app.\n\nWorking alongside another frontend developer across both applications, I helped establish the frontend foundations from initial setup—implementing authentication, middleware proxying, API communication and a shared Storybook design system while informally coordinating frontend tasks and requirements.",
			sl: "Loyalty Stars podjetjem omogoča izvajanje programov zvestobe na tehnologiji blockchain ter pokriva upravljanje programov, člane, žetone Stars, sredstva, stopnje, dejanja in nagrade. Administratorji in vodje programov upravljajo poslovno upravljavsko platformo, stranke pa uporabljajo ločeno člansko aplikacijo.\n\nSkupaj z drugim frontend razvijalcem sem na obeh aplikacijah pomagal vzpostaviti frontend temelje od začetne postavitve — implementiral sem avtentikacijo, middleware proxy, komunikacijo z API-jem in skupni oblikovni sistem v Storybooku, hkrati pa neformalno usklajeval frontend naloge in zahteve.",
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
					en: "Contributed to the initial frontend setup and structure across both the management platform and the membership app.",
					sl: "Sodeloval sem pri začetni frontend postavitvi in strukturi upravljavske platforme ter članske aplikacije.",
				},
			},
			{
				title: {
					en: "Auth & API layer",
					sl: "Avtentikacija in API",
				},
				text: {
					en: "Implemented authentication integration, Next.js middleware proxying, and API data fetching and caching with TanStack Query and Axios, including mocked backend responses when services were unavailable.",
					sl: "Implementiral sem integracijo avtentikacije, Next.js middleware proxy ter pridobivanje in predpomnjenje podatkov iz API-ja s TanStack Query in Axios, vključno s simuliranimi zalednimi odgovori, kadar storitve niso bile na voljo.",
				},
			},
			{
				title: {
					en: "Multi-role interfaces",
					sl: "Vmesniki za več vlog",
				},
				text: {
					en: "Built role-based interfaces for administrators, programme managers and loyalty members across programme, tier, token and reward workflows.",
					sl: "Razvil sem vmesnike glede na vloge za administratorje, vodje programov in člane programa zvestobe v postopkih programov, stopenj, žetonov in nagrad.",
				},
			},
			{
				title: {
					en: "Shared design system",
					sl: "Skupni oblikovni sistem",
				},
				text: {
					en: "Contributed reusable UI components and page compositions to a shared Storybook design system.",
					sl: "Prispeval sem ponovno uporabne UI komponente in kompozicije strani k skupnemu oblikovnemu sistemu v Storybooku.",
				},
			},
			{
				title: {
					en: "Team coordination",
					sl: "Usklajevanje ekipe",
				},
				text: {
					en: "Coordinated frontend tasks between two developers, helped clarify unclear requirements and designs, and kept management updated on progress.",
					sl: "Usklajeval sem frontend naloge med dvema razvijalcema, pomagal razjasniti nejasne zahteve in oblikovanje ter vodstvo obveščal o napredku.",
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
		cardImage: "/projects/loyalty-stars-card.webp",
		image: "/projects/loyalty-stars-detail.webp",
	},
	{
		id: "affilystars",
		name: "AffilyStars",
		company: equaleyes,
		category: "Business",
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
			en: "2 frontend developers",
			sl: "2 frontend razvijalca",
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
			en: "An iGaming affiliate marketing platform connecting brands and operators with affiliates for deal management, campaign tracking, analytics and commission payments.",
			sl: "Platforma partnerskega marketinga za iGaming, ki povezuje znamke in operaterje s partnerji za upravljanje dogovorov, sledenje kampanjam, analitiko in izplačila provizij.",
		},
		overviewTitle: {
			en: "Deals, campaigns and analytics for iGaming affiliates",
			sl: "Dogovori, kampanje in analitika za iGaming partnerje",
		},
		overview: {
			en: "AffilyStars connects iGaming brands and operators with affiliate partners, providing tools to configure commercial deals, manage commission structures (including USDC payments), track campaigns and monitor performance.\n\nWorking alongside one other frontend developer, I owned most of the administrative functionality—building multi-step deal configuration forms, filterable data tables, Recharts analytics dashboards and the TanStack Query data layer.",
			sl: "AffilyStars povezuje iGaming znamke in operaterje s partnerji ter ponuja orodja za nastavitev poslovnih dogovorov, upravljanje struktur provizij (vključno s plačili v USDC), sledenje kampanjam in spremljanje uspešnosti.\n\nSkupaj z enim drugim frontend razvijalcem sem bil odgovoren za večino administrativnih funkcionalnosti — gradil sem večkoračne obrazce za nastavitev dogovorov, podatkovne tabele s filtriranjem, analitične nadzorne plošče z Recharts in podatkovno plast s TanStack Query.",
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
		contributions: [
			{
				title: {
					en: "Admin & deal workflows",
					sl: "Administracija in dogovori",
				},
				text: {
					en: "Owned most of the administrative functionality, including deal creation, reusable deal templates and commission configuration.",
					sl: "Prevzel sem večino administrativnih funkcionalnosti, vključno z ustvarjanjem dogovorov, ponovno uporabnimi predlogami dogovorov in nastavitvijo provizij.",
				},
			},
			{
				title: {
					en: "Dynamic multi-step forms",
					sl: "Dinamični večkoračni obrazci",
				},
				text: {
					en: "Built complex multi-step forms with dynamic fields and conditional validation using React Hook Form.",
					sl: "Zgradil sem kompleksne večkoračne obrazce z dinamičnimi polji in pogojnim preverjanjem z React Hook Form.",
				},
			},
			{
				title: {
					en: "Analytics & data tables",
					sl: "Analitika in podatkovne tabele",
				},
				text: {
					en: "Implemented Recharts analytics dashboards and responsive tables with filtering, sorting and pagination for campaign tracking.",
					sl: "Implementiral sem analitične nadzorne plošče z Recharts in odzivne tabele s filtriranjem, razvrščanjem in paginacijo za sledenje kampanjam.",
				},
			},
			{
				title: {
					en: "Data layer & caching",
					sl: "Podatkovna plast in predpomnjenje",
				},
				text: {
					en: "Integrated backend APIs with TanStack Query, handling caching, loading and error states across admin views.",
					sl: "Zaledne API-je sem povezal s TanStack Query ter obravnaval predpomnjenje, nalaganje in napake v administrativnih pogledih.",
				},
			},
			{
				title: {
					en: "Reusable UI & design collaboration",
					sl: "Ponovno uporaben UI in sodelovanje z oblikovalci",
				},
				text: {
					en: "Built reusable responsive components from supplied designs and worked directly with designers to clarify requirements.",
					sl: "Zgradil sem ponovno uporabne odzivne komponente iz predloženih oblikovanj in neposredno sodeloval z oblikovalci pri razjasnitvi zahtev.",
				},
			},
		],
		cardImage: "/projects/affilystars-card.webp",
		image: "/projects/affilystars-detail.webp",
	},
	{
		id: "sideways",
		name: "Sideways",
		company: equaleyes,
		category: "Edtech",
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
			en: "An employee learning platform for publishing mandatory training materials, running quizzes, tracking completion and collaborating on an infinite discussion canvas.",
			sl: "Učna platforma za zaposlene za objavo obveznih izobraževalnih gradiv, izvajanje kvizov, spremljanje opravljenih vsebin in sodelovanje na neskončnem platnu za razpravo.",
		},
		overviewTitle: {
			en: "Employee learning with an infinite discussion canvas",
			sl: "Izobraževanje zaposlenih z neskončnim platnom za razpravo",
		},
		overview: {
			en: "Sideways helps organisations publish mandatory employee training materials, run quizzes and assessments, and track employee completion records across learning modules.\n\nAs the sole frontend developer on the project, I built the Angular application independently—including the training and quiz flows and an infinite-canvas discussion space built with DOM elements and CSS transforms.",
			sl: "Sideways organizacijam pomaga objavljati obvezna izobraževalna gradiva za zaposlene, izvajati kvize in ocenjevanja ter spremljati evidence opravljenih vsebin po učnih modulih.\n\nKot edini frontend razvijalec na projektu sem samostojno zgradil aplikacijo v Angularju — vključno s poteki izobraževanja in kvizov ter prostorom za razpravo na neskončnem platnu, zgrajenim z elementi DOM in CSS transformacijami.",
		},
		highlights: {
			en: [
				"Built the frontend independently and owned implementation decisions, including an interactive infinite canvas with panning, zooming, dragging and dynamically positioned cards.",
			],
			sl: [
				"Samostojno sem razvil frontend in sprejemal odločitve o implementaciji, vključno z interaktivnim neskončnim platnom s premikanjem, povečavo, vlečenjem in dinamično postavljenimi karticami.",
			],
		},
		contributions: [
			{
				title: {
					en: "Sole frontend ownership",
					sl: "Samostojna odgovornost za frontend",
				},
				text: {
					en: "Independently developed the Angular and TypeScript frontend from supplied requirements and designs.",
					sl: "Samostojno sem razvil frontend v Angular in TypeScript na podlagi predloženih zahtev in oblikovanj.",
				},
			},
			{
				title: {
					en: "Infinite discussion canvas",
					sl: "Neskončno platno za razpravo",
				},
				text: {
					en: "Built an infinite-canvas discussion interface using DOM elements and CSS transforms, supporting panning, zooming, dragging and interactive content cards.",
					sl: "Zgradil sem vmesnik za razpravo na neskončnem platnu z elementi DOM in CSS transformacijami, ki podpira premikanje, povečavo, vlečenje in interaktivne kartice z vsebino.",
				},
			},
			{
				title: {
					en: "Training & quiz workflows",
					sl: "Poteki izobraževanja in kvizov",
				},
				text: {
					en: "Implemented interfaces for organisation-managed learning materials, mandatory training, quizzes and employee completion tracking.",
					sl: "Implementiral sem vmesnike za učna gradiva, ki jih upravlja organizacija, obvezno izobraževanje, kvize in spremljanje opravljenih vsebin zaposlenih.",
				},
			},
			{
				title: {
					en: "Backend integration",
					sl: "Integracija z zaledjem",
				},
				text: {
					en: "Connected frontend views and state to backend APIs across the learning and discussion flows.",
					sl: "Poglede in stanje frontenda sem povezal z zalednimi API-ji v učnih in razpravnih potekih.",
				},
			},
		],
		cardImage: "/projects/sideways-card.webp",
		image: "/projects/sideways-detail.webp",
	},
	{
		id: "cbdc",
		name: "CBDC",
		company: equaleyes,
		category: "Fintech & Web3",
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
			en: "A production administrative dashboard for managing operations on a blockchain-backed Central Bank Digital Currency system.",
			sl: "Produkcijska administrativna nadzorna plošča za upravljanje operacij v sistemu digitalne valute centralne banke na tehnologiji blockchain.",
		},
		overviewTitle: {
			en: "Production dashboard for digital currency operations",
			sl: "Produkcijska nadzorna plošča za operacije digitalne valute",
		},
		overview: {
			en: "A production management platform for a blockchain-backed Central Bank Digital Currency (CBDC) system, giving administrators operational control over currency issuance and fund allocation.\n\nAs the sole frontend developer, I built the administrative dashboard independently—implementing interfaces for minting digital currency, delegating funds to designated wallets and connecting workflows to backend services.",
			sl: "Produkcijska upravljavska platforma za sistem digitalne valute centralne banke (CBDC) na tehnologiji blockchain, ki administratorjem omogoča operativni nadzor nad izdajo valute in dodeljevanjem sredstev.\n\nKot edini frontend razvijalec sem samostojno zgradil administrativno nadzorno ploščo — implementiral sem vmesnike za izdajo digitalne valute, dodeljevanje sredstev določenim denarnicam in povezovanje potekov z zalednimi storitvami.",
		},
		highlights: {
			en: [
				"Sole frontend developer: built the interfaces for minting digital currency and delegating funds to wallets, integrated with backend APIs.",
			],
			sl: [
				"Edini frontend razvijalec: vmesniki za izdajo digitalne valute in dodeljevanje sredstev denarnicam, povezani z zalednimi API-ji.",
			],
		},
		contributions: [
			{
				title: {
					en: "Sole frontend ownership",
					sl: "Samostojna odgovornost za frontend",
				},
				text: {
					en: "Independently developed the production frontend in React, Next.js and TypeScript while backend and blockchain engineers handled the underlying services.",
					sl: "Samostojno sem razvil produkcijski frontend v React, Next.js in TypeScript, medtem ko so zaledni in blockchain inženirji skrbeli za osnovne storitve.",
				},
			},
			{
				title: {
					en: "Digital currency minting",
					sl: "Izdaja digitalne valute",
				},
				text: {
					en: "Built administrative interfaces and workflows for issuing and minting digital currency.",
					sl: "Zgradil sem administrativne vmesnike in poteke za izdajo digitalne valute.",
				},
			},
			{
				title: {
					en: "Wallet delegation",
					sl: "Dodeljevanje denarnicam",
				},
				text: {
					en: "Implemented operational flows for delegating funds to designated wallets and managing currency operations.",
					sl: "Implementiral sem operativne poteke za dodeljevanje sredstev določenim denarnicam in upravljanje valutnih operacij.",
				},
			},
			{
				title: {
					en: "Backend integration",
					sl: "Integracija z zaledjem",
				},
				text: {
					en: "Integrated the administrative dashboard with backend APIs.",
					sl: "Administrativno nadzorno ploščo sem povezal z zalednimi API-ji.",
				},
			},
		],
		cardImage: "/projects/cbdc-card.webp",
		image: "/projects/cbdc-detail.webp",
	},
	{
		id: "alert-key-generator",
		name: "Alert Key Generator",
		company: equaleyes,
		category: "Fintech & Web3",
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
			"Next.js 13",
			"React 18",
			"TypeScript",
			"TanStack Query",
			"Redux Toolkit",
			"Axios",
			"Azure AD OAuth2",
			"nChain Design System",
		],
		summary: {
			en: "An administrative governance portal for creating, reviewing and authorising blockchain network alerts before approved alerts are broadcast to miners.",
			sl: "Administrativni portal za upravljanje, v katerem se ustvarjajo, pregledujejo in avtorizirajo opozorila blockchain omrežja, preden se odobrena opozorila oddajo rudarjem.",
		},
		overviewTitle: {
			en: "Governance workflows for blockchain network alerts",
			sl: "Poteki upravljanja za opozorila blockchain omrežja",
		},
		overview: {
			en: "Alert Key Generator (AKG) is an administrative portal for blockchain network governance. Administrators create and approve alert requests—covering actions like coin freezing, confiscation, peer banning, block invalidation and key rotation—while verifiers and signers review and authorise them before broadcast to miners.\n\nAs the sole frontend contributor, I built the entire governance interface on top of the nChain design system, integrating Azure AD OAuth2 authentication, multi-role approval workflows and backend APIs.",
			sl: "Alert Key Generator (AKG) je administrativni portal za upravljanje blockchain omrežja. Administratorji ustvarjajo in odobravajo zahtevke za opozorila — ki pokrivajo dejanja, kot so zamrznitev kovancev, zaplemba, prepoved vrstnikov, razveljavitev blokov in rotacija ključev — preverjevalci in podpisniki pa jih pregledajo in avtorizirajo pred oddajo rudarjem.\n\nKot edini frontend sodelavec sem zgradil celoten vmesnik za upravljanje na oblikovnem sistemu nChain ter vključil avtentikacijo Azure AD OAuth2, večvlogovne postopke odobritve in zaledne API-je.",
		},
		highlights: {
			en: [
				"Sole frontend developer: alert-request workflows for administrators and verifiers, plus user and role management.",
			],
			sl: [
				"Edini frontend razvijalec: postopki za zahtevke za opozorila za administratorje in preverjevalce ter upravljanje uporabnikov in vlog.",
			],
		},
		contributions: [
			{
				title: {
					en: "Sole frontend ownership",
					sl: "Samostojna odgovornost za frontend",
				},
				text: {
					en: "Independently built the governance portal using Next.js 13, React 18, TypeScript and the nChain design system.",
					sl: "Samostojno sem zgradil portal za upravljanje z Next.js 13, React 18, TypeScript in oblikovnim sistemom nChain.",
				},
			},
			{
				title: {
					en: "Alert & authorisation workflows",
					sl: "Poteki opozoril in avtorizacije",
				},
				text: {
					en: "Implemented interfaces for creating, tracking, reviewing and approving network alert requests across administrator, verifier and signer roles.",
					sl: "Implementiral sem vmesnike za ustvarjanje, sledenje, pregledovanje in odobritev zahtevkov za omrežna opozorila za vloge administratorja, preverjevalca in podpisnika.",
				},
			},
			{
				title: {
					en: "User, role & auth management",
					sl: "Upravljanje uporabnikov, vlog in avtentikacije",
				},
				text: {
					en: "Built user and role management screens alongside Azure AD OAuth2 authentication, password setup/reset and 2FA/MFA flows.",
					sl: "Zgradil sem zaslone za upravljanje uporabnikov in vlog skupaj z avtentikacijo Azure AD OAuth2, nastavitvijo in ponastavitvijo gesla ter poteki 2FA/MFA.",
				},
			},
			{
				title: {
					en: "State & API integration",
					sl: "Stanje in integracija API-ja",
				},
				text: {
					en: "Connected frontend governance workflows to backend and authentication services using TanStack Query, Redux Toolkit and Axios.",
					sl: "Frontend poteke upravljanja sem povezal z zalednimi in avtentikacijskimi storitvami s TanStack Query, Redux Toolkit in Axios.",
				},
			},
		],
		cardImage: "/projects/alert-key-generator-card.webp",
		image: "/projects/alert-key-generator-detail.webp",
	},
	{
		id: "libraro",
		name: "Libraro",
		company: equaleyes,
		category: "Media & content",
		role: {
			en: "Frontend developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "Frontend team",
			sl: "Frontend ekipa",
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
			en: "A literary platform connecting readers, writers and publishing partners through manuscript discovery, publishing, subscriptions and reading experiences.",
			sl: "Literarna platforma, ki povezuje bralce, pisce in založniške partnerje prek odkrivanja rokopisov, objavljanja, naročnin in bralne izkušnje.",
		},
		overviewTitle: {
			en: "Connecting readers, writers and publishing partners",
			sl: "Povezovanje bralcev, piscev in založniških partnerjev",
		},
		overview: {
			en: "Libraro is a literary platform serving readers, writers and publishing partners—combining literature discovery, manuscript uploads and publishing, user feeds, subscriptions and an in-app reading experience.\n\nWorking as part of the frontend team, I contributed across most areas of the platform, implementing interfaces from supplied designs and collaborating closely with designers to clarify requirements.",
			sl: "Libraro je literarna platforma za bralce, pisce in založniške partnerje — združuje odkrivanje literature, nalaganje in objavljanje rokopisov, uporabniške vire, naročnine in bralno izkušnjo v aplikaciji.\n\nKot del frontend ekipe sem prispeval k večini področij platforme, implementiral vmesnike iz predloženih oblikovanj in tesno sodeloval z oblikovalci pri razjasnitvi zahtev.",
		},
		contributions: [
			{
				title: {
					en: "Cross-platform feature delivery",
					sl: "Razvoj funkcionalnosti na celotni platformi",
				},
				text: {
					en: "Developed frontend functionality across core user experiences for reader, writer and partner roles.",
					sl: "Razvil sem frontend funkcionalnosti v osrednjih uporabniških izkušnjah za vloge bralca, pisca in partnerja.",
				},
			},
			{
				title: {
					en: "UI & component implementation",
					sl: "Implementacija UI in komponent",
				},
				text: {
					en: "Built interfaces using Radix UI, NextUI and supplied designs, collaborating with designers to resolve edge cases.",
					sl: "Zgradil sem vmesnike z Radix UI, NextUI in predloženimi oblikovanji ter z oblikovalci reševal robne primere.",
				},
			},
			{
				title: {
					en: "Data & state integration",
					sl: "Integracija podatkov in stanja",
				},
				text: {
					en: "Integrated frontend views with application data using TanStack Query and Redux Toolkit.",
					sl: "Poglede frontenda sem povezal s podatki aplikacije s TanStack Query in Redux Toolkit.",
				},
			},
		],
		cardImage: "/projects/libraro-card.webp",
		image: "/projects/libraro-detail.webp",
	},
	{
		id: "e-cash",
		name: "e-Cash",
		company: equaleyes,
		category: "Fintech & Web3",
		role: {
			en: "Frontend developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "2 frontend developers",
			sl: "2 frontend razvijalca",
		},
		stack: ["React", "Next.js", "TypeScript", "Progressive Web App"],
		summary: {
			en: "A proof-of-concept Progressive Web App exploring digital cash workflows, from loading bank funds to making purchases and converting balances back.",
			sl: "Prototip progresivne spletne aplikacije, ki raziskuje poteke digitalne gotovine, od nalaganja bančnih sredstev do nakupov in pretvorbe stanja nazaj.",
		},
		overviewTitle: {
			en: "Proof-of-concept PWA for digital cash workflows",
			sl: "Prototip PWA za poteke digitalne gotovine",
		},
		overview: {
			en: "e-Cash is a proof-of-concept progressive web application demonstrating end-to-end digital cash flows—allowing users to upload funds from a bank, convert them into a digital cash balance, make purchases and convert funds back.\n\nSharing frontend development roughly equally with another developer, I contributed to the React and Next.js PWA experience and core user workflows.",
			sl: "e-Cash je prototip progresivne spletne aplikacije, ki prikazuje celovite poteke digitalne gotovine — uporabnikom omogoča nalaganje sredstev iz banke, pretvorbo v stanje digitalne gotovine, nakupe in pretvorbo sredstev nazaj.\n\nFrontend razvoj sem si približno enakomerno delil z drugim razvijalcem in prispeval k izkušnji PWA v React in Next.js ter k osrednjim uporabniškim potekom.",
		},
		contributions: [
			{
				title: {
					en: "Digital cash workflows",
					sl: "Poteki digitalne gotovine",
				},
				text: {
					en: "Built frontend flows demonstrating bank fund uploads, conversion to digital cash, purchases and conversion back.",
					sl: "Zgradil sem frontend poteke, ki prikazujejo nalaganje bančnih sredstev, pretvorbo v digitalno gotovino, nakupe in pretvorbo nazaj.",
				},
			},
			{
				title: {
					en: "PWA implementation",
					sl: "Implementacija PWA",
				},
				text: {
					en: "Contributed to the Progressive Web App user experience in React, Next.js and TypeScript.",
					sl: "Prispeval sem k uporabniški izkušnji Progressive Web App v React, Next.js in TypeScript.",
				},
			},
			{
				title: {
					en: "Collaborative delivery",
					sl: "Skupna izvedba",
				},
				text: {
					en: "Shared frontend development roughly 50/50 with another frontend developer.",
					sl: "Frontend razvoj sem si približno 50/50 delil z drugim frontend razvijalcem.",
				},
			},
		],
		cardImage: "/projects/e-cash-card.webp",
		image: "/projects/e-cash-detail.webp",
		isMobile: true,
	},
	// {
	// 	id: "red-pill",
	// 	name: "Red Pill",
	// 	company: equaleyes,
	// 	category: "Edtech",
	// 	role: {
	// 		en: "Frontend developer",
	// 		sl: "Frontend razvijalec",
	// 	},
	// 	team: {
	// 		en: "2 frontend developers",
	// 		sl: "2 frontend razvijalca",
	// 	},
	// 	stack: ["Angular", "TypeScript"],
	// 	summary: {
	// 		en: "An educational platform enabling colleges to organise student competitions, events and points-based reward programmes.",
	// 		sl: "Izobraževalna platforma, s katero fakultete organizirajo študentska tekmovanja, dogodke in programe nagrajevanja s točkami.",
	// 	},
	// 	overviewTitle: {
	// 		en: "Student competitions, events and points-based rewards",
	// 		sl: "Študentska tekmovanja, dogodki in nagrade s točkami",
	// 	},
	// 	overview: {
	// 		en: "Red Pill is an educational platform helping colleges organise student competitions, events and reward programmes while recognising participation and achievements through a points-based system.\n\nSharing frontend development roughly equally with another developer, I worked across application interfaces and core platform functionality in Angular and TypeScript.",
	// 		sl: "Red Pill je izobraževalna platforma, ki fakultetam pomaga organizirati študentska tekmovanja, dogodke in programe nagrajevanja ter prepoznava sodelovanje in dosežke s točkovnim sistemom.\n\nFrontend razvoj sem si približno enakomerno delil z drugim razvijalcem in delal na vmesnikih aplikacije ter osrednjih funkcionalnostih platforme v Angular in TypeScript.",
	// 	},
	// 	contributions: [
	// 		{
	// 			title: {
	// 				en: "Platform interfaces",
	// 				sl: "Vmesniki platforme",
	// 			},
	// 			text: {
	// 				en: "Developed frontend views and functionality for college events, student competitions and achievement tracking.",
	// 				sl: "Razvil sem frontend poglede in funkcionalnosti za fakultetne dogodke, študentska tekmovanja in spremljanje dosežkov.",
	// 			},
	// 		},
	// 		{
	// 			title: {
	// 				en: "Reward & points flows",
	// 				sl: "Poteki nagrad in točk",
	// 			},
	// 			text: {
	// 				en: "Contributed to user interfaces supporting participation tracking and points-based student recognition.",
	// 				sl: "Prispeval sem k uporabniškim vmesnikom za spremljanje sodelovanja in prepoznavanje študentov s točkami.",
	// 			},
	// 		},
	// 		{
	// 			title: {
	// 				en: "Collaborative delivery",
	// 				sl: "Skupna izvedba",
	// 			},
	// 			text: {
	// 				en: "Shared frontend development roughly 50/50 with another frontend developer.",
	// 				sl: "Frontend razvoj sem si približno 50/50 delil z drugim frontend razvijalcem.",
	// 			},
	// 		},
	// 	],
	// 	cardImage: projectImage,
	// 	image: projectImage,
	// },
	{
		id: "blare",
		name: "Blare",
		company: equaleyes,
		category: "Media & content",
		role: {
			en: "Frontend developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "3-person team (2 frontend developers)",
			sl: "Tričlanska ekipa (2 frontend razvijalca)",
		},
		stack: ["Angular", "GraphQL"],
		summary: {
			en: "An experimental pay-per-listen music streaming application where users load account funds and pay a small amount per song played.",
			sl: "Eksperimentalna aplikacija za pretakanje glasbe s plačilom na poslušanje, kjer uporabniki naložijo sredstva na račun in plačajo majhen znesek za vsako predvajano skladbo.",
		},
		overviewTitle: {
			en: "Experimental pay-per-listen music streaming",
			sl: "Eksperimentalno pretakanje glasbe s plačilom na poslušanje",
		},
		overview: {
			en: "Blare is an experimental music streaming application exploring a pay-per-listen alternative to subscription streaming—letting users load funds into an account and automatically deducting a small amount for each song played.\n\nWorking inside a three-person team alongside another frontend developer, I contributed to the Angular and GraphQL frontend interfaces.",
			sl: "Blare je eksperimentalna aplikacija za pretakanje glasbe, ki raziskuje alternativo naročniškemu pretakanju s plačilom na poslušanje — uporabniki naložijo sredstva na račun, za vsako predvajano skladbo pa se samodejno odšteje majhen znesek.\n\nV tričlanski ekipi sem skupaj z drugim frontend razvijalcem prispeval k frontend vmesnikom v Angular in GraphQL.",
		},
		contributions: [
			{
				title: {
					en: "Pay-per-listen interfaces",
					sl: "Vmesniki za plačilo na poslušanje",
				},
				text: {
					en: "Contributed to application interfaces for user balances, loading funds and song playback deductions.",
					sl: "Prispeval sem k vmesnikom aplikacije za stanja uporabnikov, nalaganje sredstev in odbitke ob predvajanju skladb.",
				},
			},
			{
				title: {
					en: "Angular & GraphQL integration",
					sl: "Integracija Angular in GraphQL",
				},
				text: {
					en: "Built frontend views connected to the application's GraphQL backend.",
					sl: "Zgradil sem frontend poglede, povezane z GraphQL zaledjem aplikacije.",
				},
			},
			{
				title: {
					en: "Small-team collaboration",
					sl: "Sodelovanje v majhni ekipi",
				},
				text: {
					en: "Delivered shared frontend work within a three-person project team.",
					sl: "Skupno frontend delo sem opravljal v tričlanski projektni ekipi.",
				},
			},
		],
		cardImage: "/projects/blare-card.webp",
		image: "/projects/blare-detail.webp",
	},
	{
		id: "distromint",
		name: "Distromint",
		company: equaleyes,
		category: "Fintech & Web3",
		role: {
			en: "Frontend developer",
			sl: "Frontend razvijalec",
		},
		team: {
			en: "Frontend team",
			sl: "Frontend ekipa",
		},
		stack: ["Next.js"],
		summary: {
			en: "An NFT marketplace interface for discovering, exploring and trading digital assets.",
			sl: "Vmesnik tržnice NFT za odkrivanje, raziskovanje in trgovanje z digitalnimi sredstvi.",
		},
		overviewTitle: {
			en: "Digital asset discovery and NFT marketplace",
			sl: "Odkrivanje digitalnih sredstev in tržnica NFT",
		},
		overview: {
			en: "Distromint is a digital marketplace focused on NFTs, giving users an interface to discover, explore and interact with digital assets.\n\nWorking alongside other frontend developers, I contributed to the Next.js frontend interfaces and application functionality.",
			sl: "Distromint je digitalna tržnica, osredotočena na NFT, ki uporabnikom ponuja vmesnik za odkrivanje in raziskovanje digitalnih sredstev ter interakcijo z njimi.\n\nSkupaj z drugimi frontend razvijalci sem prispeval k frontend vmesnikom in funkcionalnostim aplikacije v Next.js.",
		},
		contributions: [
			{
				title: {
					en: "Marketplace interfaces",
					sl: "Vmesniki tržnice",
				},
				text: {
					en: "Contributed to Next.js interfaces for browsing and discovering digital assets.",
					sl: "Prispeval sem k vmesnikom v Next.js za brskanje in odkrivanje digitalnih sredstev.",
				},
			},
			{
				title: {
					en: "Frontend development",
					sl: "Razvoj frontenda",
				},
				text: {
					en: "Implemented application views and functionality alongside the frontend team.",
					sl: "Implementiral sem poglede in funkcionalnosti aplikacije skupaj s frontend ekipo.",
				},
			},
		],
		cardImage: "/projects/distromint-card.webp",
		image: "/projects/distromint-detail.webp",
	},
];
