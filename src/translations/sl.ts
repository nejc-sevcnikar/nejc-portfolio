import type { Translations } from "./en";

export const sl: Translations = {
	nav: {
		home: "Domov",
		about: "O meni",
		experience: "Izkušnje",
		projects: "Projekti",
		contact: "Kontakt",
	},
	hireMe: "Najemi me",
	downloadCv: "Prenesi življenjepis",
	cvPdf: "PDF",
	openMenu: "Odpri meni",
	closeMenu: "Zapri meni",
	language: "Jezik",
	location: "Maribor, Slovenija · CET",
	copyright: "© 2026 Nejc Sevčnikar · Maribor, Slovenija",
	viewCaseStudy: "Oglej si študijo primera →",
	categories: {
		"Fintech & Web3": "Fintech in Web3",
		Business: "Poslovno",
		Edtech: "Izobraževalna tehnologija",
		"Media & content": "Mediji in vsebina",
	},
	stats: {
		years: "let profesionalnega frontend dela",
		products: "izdelanih produktov in prototipov",
		soleFrontend: "projekti kot edini frontend razvijalec",
		degree: "Računalništvo, Univerza v Mariboru",
	},
	ctaBand: {
		heading: "Zgradimo nekaj zanesljivega.",
		text: "Iščete frontend razvijalca za svojo ekipo? Z veseljem prisluhnem.",
		message: "Pošlji sporočilo",
		linkedIn: "LinkedIn",
	},
	pages: {
		home: "Domov",
		about: "O meni",
		experience: "Izkušnje",
		projects: "Projekti",
		contact: "Kontakt",
	},
	about: {
		intro: {
			eyebrow: "O meni",
			title:
				"Živjo, sem Nejc. Kompleksne produkte spreminjam v vmesnike, na katere se ljudje lahko zanesejo.",
			paragraph1:
				"Sem frontend inženir iz Maribora, specializiran za React, Next.js in TypeScript. Več kot pet let gradim kompleksne spletne aplikacije, postavljam frontend arhitekturo in razvijam ponovno uporabne, vzdržljive sisteme komponent.",
			paragraph2:
				"Z veseljem prevzamem odgovornost za funkcionalnosti in celotne aplikacije, prispevam k tehničnim odločitvam ter tesno sodelujem z oblikovalci in razvijalci. Najbolj me zanimajo frontend arhitektura, UI inženiring ter gradnja intuitivnih, zanesljivih uporabniških vmesnikov.",
			photoAlt: "Nejc",
			meta: {
				basedIn: {
					label: "Lokacija",
					value: "Maribor, Slovenija",
				},
				languages: {
					label: "Jeziki",
					value: "Slovenščina (materni) · Angleščina (C1)",
				},
				currently: {
					label: "Trenutno",
					value: "Odprt za nove frontend vloge",
				},
			},
		},
		values: {
			eyebrow: "Kako delam",
			title: "Kaj mi je pomembno.",
			items: {
				cleanCode: {
					title: "Čista koda",
					description:
						"Berljiva in predvidljiva koda, ki jo naslednji razvijalec lahko prevzame brez uvajanja.",
				},
				componentDriven: {
					title: "Komponentni pristop",
					description:
						"Ponovno uporabne komponente, lastni hooki in Atomic Design, dokumentirani v Storybooku.",
				},
				separationOfConcerns: {
					title: "Ločevanje odgovornosti",
					description:
						"Podatki, stanje in uporabniški vmesnik ostanejo ločeni, zato je funkcionalnosti lažje spreminjati in testirati.",
				},
				ownership: {
					title: "Odgovornost",
					description:
						"Od začetne postavitve do izdane funkcionalnosti, vključno z usmerjanjem sodelavcev skozi delo.",
				},
			},
		},
		skills: {
			eyebrow: "Veščine",
			title: "Tehnična orodja.",
			items: {
				frontend: {
					title: "Razvoj frontenda",
					description:
						"React, Next.js, Angular, TypeScript, JavaScript, HTML5, CSS3, SCSS",
				},
				architecture: {
					title: "Arhitektura",
					description:
						"Komponentna arhitektura, ponovno uporabne komponente, lastni hooki, Atomic Design",
				},
				stateForms: {
					title: "Stanje in obrazci",
					description: "TanStack Query, Redux Toolkit, React Hook Form",
				},
				ui: {
					title: "Razvoj UI",
					description:
						"Tailwind CSS, Bootstrap, Radix UI, Storybook, odzivno oblikovanje",
				},
				apis: {
					title: "API-ji in integracija",
					description:
						"REST API-ji, GraphQL, Axios, avtentikacija, nadzor dostopa glede na vloge",
				},
				testing: {
					title: "Testiranje in sodelovanje",
					description:
						"Playwright, Cypress, Git, GitHub, GitLab, pregledi kode",
				},
			},
		},
		education: {
			eyebrow: "Izobrazba",
			items: {
				university: {
					title: "Dipl. inž. računalništva in informacijskih tehnologij",
					description: "Univerza v Mariboru, FERI · 2017 – 2021",
				},
				highSchool: {
					title: "Tehnik računalništva",
					description:
						"Šolski center Velenje – Elektro in računalniška šola · 2013 – 2017",
				},
			},
		},
		cv: {
			eyebrow: "Prenesi življenjepis",
			title: "Raje PDF?",
			subtitle: "Izberite različico, ki vam ustreza.",
			items: {
				international: "Mednarodni CV (EN)",
				slovenian: "Slovenski CV (SL)",
				us: "US Resume",
			},
		},
	},
	experience: {
		hero: {
			eyebrow: "Izkušnje",
			titleStart: "Pet let razvoja ",
			titleAccent: "produkcijskih frontendov.",
			lead: "Od pripravnika za avtomatizacijo testiranja do frontend razvijalca na področju fintecha, blockchaina in poslovnih aplikacij pri Equaleyes Solutions.",
			downloadCv: "Prenesi življenjepis",
		},
		timeline: {
			items: {
				current: {
					period: "Okt 2021 – danes",
					role: "Frontend razvijalec",
					org: "Equaleyes Solutions d.o.o. · Maribor, Slovenija",
					bullets: [
						"Razvijam in vzdržujem spletne aplikacije z React, Next.js, TypeScript in Angular.",
						"Implementiram frontend funkcionalnosti in povezujem uporabniške vmesnike z REST API-ji.",
						"Gradim ponovno uporabne komponente in vzdržljive frontend strukture v poslovnih in fintech aplikacijah.",
						"Sodelujem z oblikovalci in razvijalci, sodelujem v tehničnih razpravah in izvajam preglede kode.",
						"Prispevam k odzivnim spletnim aplikacijam in razvoju Progressive Web App (PWA).",
					],
				},
				student: {
					period: "Okt 2020 – Okt 2021",
					role: "Frontend razvijalec (študentsko delo)",
					org: "Equaleyes Solutions d.o.o. · Maribor, Slovenija",
					bullets: [
						"Razvil sem frontend učne platforme Sideways z Angular in TypeScript.",
						"Implementiral sem vmesnike za izobraževalne vsebine, kvize in spremljanje napredka zaposlenih.",
						"Povezal sem frontend komponente z zalednimi API-ji.",
					],
				},
				intern: {
					period: "Mar 2020 – Maj 2020",
					role: "Inženir za avtomatizacijo testiranja (praksa)",
					org: "Equaleyes Solutions d.o.o. · Maribor, Slovenija",
					bullets: [
						"Gradil in vzdrževal sem avtomatizirane teste za spletno bančno aplikacijo s Cypress in TypeScript.",
						"Izvajal sem funkcionalno in regresijsko testiranje, analiziral rezultate in poročal o napakah.",
					],
				},
				industrial: {
					period: "Jul 2019 – Sep 2019",
					role: "Pomočnik za konfiguracijo industrijskih sistemov",
					org: "SMM Production Systems Ltd. · Maribor, Slovenija",
					bullets: [
						"Vnašal sem tehnične parametre iz načrtov industrijskih transportnih sistemov v specializirano programsko opremo za načrtovanje.",
						"Pripravljal sem konfiguracijske podatke in podatke o komponentah za inženirsko delo in izvedbo.",
					],
				},
				erasmus: {
					period: "Mar 2016 – Apr 2016",
					role: "Spletni razvijalec (praksa Erasmus+)",
					org: "Richmoore & Anderson LTD · Hamrun, Malta",
					bullets: [
						"Sodeloval sem pri razvoju, implementaciji in testiranju spletnih ter mobilnih aplikacij.",
						"Odpravljal sem napake in sodeloval z mednarodno, angleško govorečo razvojno ekipo.",
					],
				},
			},
		},
		sidebar: {
			eyebrow: "Na kratko",
			seeProjects: "Poglej projekte",
			items: {
				years: {
					title: "5+ let",
					description: "profesionalnega frontend razvoja",
				},
				domains: {
					title: "Fintech · Web3",
					description: "ter poslovni, edtech in iGaming produkti",
				},
				reviews: {
					title: "Pregledi",
					description: "redni pregledi kode in tehnično usmerjanje",
				},
			},
		},
	},
	projects: {
		hero: {
			eyebrow: "Projekti",
			titleStart: "Produkti, ki sem jih pomagal ",
			titleAccent: "oživeti.",
			lead: "Od blockchain programov zvestobe do nadzornih plošč centralnih bank in učnih platform, to so frontendi, ki sem jih zgradil ali za katere sem bil odgovoren.",
		},
		list: {
			all: "Vse",
			selected: "Izbrani projekti",
		},
		detail: {
			back: "Vsi projekti",
			eyebrow: "Študija primera",
			role: "Vloga",
			team: "Ekipa",
			company: "Podjetje",
			stack: "Tehnologije",
			overview: "Pregled",
			contributionsEyebrow: "Kaj sem naredil",
			contributionsTitle: "Moj prispevek",
			previous: "Prejšnji projekt",
			next: "Naslednji projekt",
		},
	},
	contact: {
		intro: {
			eyebrow: "Kontakt",
			titleStart: "Pogovorimo se o ",
			titleAccent: "vaši ekipi.",
			lead: "Odprt sem za frontend vloge, na lokaciji v Sloveniji ali na daljavo. Pošljite sporočilo in oglasim se vam, takoj ko bo mogoče.",
			emailLabel: "E-pošta",
			linkedInLabel: "LinkedIn",
			locationLabel: "Lokacija",
			cvPrompt: "Potrebujete moj CV?",
		},
		form: {
			title: "Pošljite sporočilo",
			name: "Ime",
			namePlaceholder: "Vaše ime",
			email: "E-pošta",
			emailPlaceholder: "ime@podjetje.si",
			company: "Podjetje (neobvezno)",
			companyPlaceholder: "Ime podjetja",
			topic: "Za kaj gre?",
			topicOptions: {
				"full-time": "Redna zaposlitev",
				contract: "Pogodbeno / projektno delo",
				other: "Nekaj drugega",
			},
			message: "Sporočilo",
			messagePlaceholder: "Povejte mi o vlogi in vaši ekipi...",
			note: "Običajno odgovorim v dveh delovnih dneh.",
			submit: "Pošljite sporočilo",
			sending: "Pošiljanje...",
			success: "Hvala, vaše sporočilo je bilo poslano.",
			error: "Nekaj je šlo narobe. Poskusite znova.",
		},
	},
	home: {
		hero: {
			badge: "Odprt za nove frontend vloge",
			title: "Gradim čiste, na komponentah temelječe vmesnike z ",
			titleHighlight: "React, Next.js in TypeScript.",
			lead: "Frontend inženir iz Maribora, s 5+ leti profesionalnih izkušenj pri gradnji kompleksnih spletnih aplikacij za fintech, blockchain in edtech produkte.",
			getInTouch: "Stopi v stik",
			photoValue: "5+ let",
			photoLabel: "razvoja produkcijskih frontendov",
		},
		projects: {
			eyebrow: "Izbrano delo",
			title: "Projekti, ki sem jih zgradil.",
			allProjects: "Vseh 10 projektov →",
		},
		toolkit: {
			eyebrow: "Orodja",
			title: "S čim delam",
			groups: {
				frontend: "Frontend",
				stateAndData: "Stanje in podatki",
				uiAndQuality: "UI in kakovost",
			},
		},
		experience: {
			eyebrow: "Izkušnje",
			title: "Kje sem delal",
			fullExperience: "Vse izkušnje →",
			items: {
				current: {
					period: "Okt 2021 – danes",
					role: "Frontend razvijalec",
				},
				student: {
					period: "2020 – 2021",
					role: "Frontend razvijalec (študent)",
				},
				intern: {
					period: "2020",
					role: "QA inženir za avtomatizacijo (praksa)",
				},
			},
		},
	},
	projectNotFound: "Projekt ni bil najden",
	notFound: {
		eyebrow: "404",
		title: "Stran ni bila najdena",
		lead: "Ta stran ne obstaja.",
	},
};
