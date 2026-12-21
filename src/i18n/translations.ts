export type Locale = 'en' | 'es';

export interface ExperienceItem {
	id: string;
	year: string;
	title: string;
	role: string;
	period: string;
	description: string;
	highlightLabel: string;
	highlights: string[];
	stack: string[];
	gallery?: {
		row1?: { src: string; alt: string };
		row2?: { src: string; alt: string; pages?: string[] }[];
	};
}

export interface EducationItem {
	school: string;
	degree: string;
	period: string;
}

export interface ProjectItem {
	title: string;
	category: string;
	description: string;
	stack: string[];
	repoUrl?: string;
	previewImg?: string;
	featured?: boolean;
}

const ceadPages = Array.from(
	{ length: 14 },
	(_, i) => `/assets/CEaD_ManualdeIdentidad/CEaD_ManualdeIdentidad_page-${String(i + 1).padStart(4, '0')}.webp`,
);

const ddiePages = Array.from(
	{ length: 20 },
	(_, i) => `/assets/DDIE_ManualdeIDentidad/DDIE_ManualdeIDentidad_page-${String(i + 1).padStart(4, '0')}.webp`,
);

export const translations = {
	en: {
		seo: {
			homeTitle: 'Daniel Aguilera — Full-Stack Developer & Brand Designer in La Paz, B.C.S.',
			homeDescription:
				'Full-stack software developer (Kotlin, Java, Astro, PostgreSQL) & brand designer in La Paz, B.C.S., Mexico. Serving local clients and remote teams across Mexico and the US.',
			projectsTitle: 'Projects — Daniel Aguilera | Software & Brand Design Portfolio',
			projectsDescription:
				'Software engineering, Android, automation, and brand identity projects by Daniel Aguilera in La Paz, B.C.S., Mexico.',
			notFoundTitle: 'Page Not Found — Daniel Aguilera',
			notFoundDescription: 'The page you are looking for could not be found.',
		},
		nav: {
			about: 'About me',
			projects: 'Projects',
			experience: 'Experience',
			education: 'Education',
			downloadCv: 'Download CV',
			switchLabel: 'ES',
			switchAria: 'Cambiar a español',
			openMenu: 'Open navigation menu',
			closeMenu: 'Close navigation menu',
		},
		hero: {
			whatsappUrl:
				'https://wa.me/526123484594?text=Hi%20Daniel%2C%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect.',
			emailSubject: 'Project%20inquiry%20%E2%80%94%20danielaguilera.dev',
			srPrefix: 'Daniel Aguilera — ',
			roleLine1: 'SOFTWARE',
			roleLine2: 'DEVELOPER',
			roleAnd: 'AND ',
			roleLine3: 'DESIGNER',
			contactMe: 'Contact me',
			verified: 'Verified Google developer',
			bio: 'Full-stack developer & designer crafting reliable financial systems, brand identities, and user-centered digital products.',
		},
		lastProjects: {
			role: 'Creator & Lead Developer',
			descriptionPrefix: 'Creating Specere started by paying attention to a recurring problem: ',
			descriptionQuote: '"Why is everything so expensive?"',
			descriptionSuffix: ' Now, everyone in my city can pick the lowest price before shopping.',
			seeMore: 'See more...',
			videoTitle: 'Specere — App Demo',
			blueprintsTitle: 'Specere — Blueprints',
			blueprintsAlt: 'Specere hand-drawn blueprints',
		},
		experience: {
			heading: 'Experience',
			prevPage: 'Previous page',
			nextPage: 'Next page',
			items: [
				{
					id: 'exp-1',
					year: '2022',
					title: 'Brand Designer — Universidad Autónoma de Baja California Sur',
					role: 'Brand Designer',
					period: '2022 · UABCS',
					description:
						'Visual identity design and institutional brand manuals for departments at Universidad Autónoma de Baja California Sur.',
					highlightLabel: 'Activities',
					highlights: [
						'Visual identity design and brand manual for CEaD (UABCS).',
						'Graphic system and brand identity manual development for DDIE (UABCS).',
					],
					stack: ['Brand Design', 'Identity Manual', 'Illustrator', 'UABCS'],
					gallery: {
						row2: [
							{ src: ceadPages[0], alt: 'CEaD UABCS Brand Identity Manual', pages: ceadPages },
							{ src: ddiePages[0], alt: 'DDIE UABCS Brand Identity Manual', pages: ddiePages },
						],
					},
				},
				{
					id: 'exp-2',
					year: '2023',
					title: 'Personal Assistant & Translator — UABCS × Tottori Exchange Program',
					role: 'Personal Assistant & Translator',
					period: 'Aug 2023 – Sep 2023 · 2 months',
					description:
						'Equipping students from UABCS and Tottori University with tools to strengthen cross-cultural collaboration and teamwork.',
					highlightLabel: 'Activities',
					highlights: [
						'Personal assistance and live translation for students from UABCS and Tottori University.',
						'Facilitated tools and activities to build intercultural collaboration and teamwork.',
					],
					stack: ['Translation', 'Collaboration', 'Teamwork', 'UABCS × Tottori'],
					gallery: {
						row1: { src: '/assets/lapaz.webp', alt: 'La Paz, BCS' },
						row2: [
							{ src: '/assets/certified.webp', alt: 'Program certificate' },
							{ src: '/assets/final.webp', alt: 'Program closing group photo' },
						],
					},
				},
				{
					id: 'exp-3',
					year: '2024',
					title: 'Operations & QA Supervisor — State Electoral Institute, La Paz, B.C.S.',
					role: 'System Operations & QA Supervisor',
					period: 'May 2024 – Jun 2024',
					description:
						'Operational supervision and verification of the electronic voting system during the electoral process.',
					highlightLabel: 'Activities',
					highlights: [
						'Full supervision of tests and drills for the electronic voting system, ensuring 100% continuous uptime and accurate data during peak-demand election days.',
						'Trained and guided 30+ operations team members, establishing clear workflows that eliminated data-entry errors under strict deadlines.',
					],
					stack: ['QA Testing', 'Stress Testing', 'Operations', 'Training'],
				},
				{
					id: 'exp-4',
					year: '2025 - present',
					title: 'Full-Stack Financial Systems Developer — General Directorate of IT, B.C.S.',
					role: 'Java Microservices/Web Developer – JSP-Servlet Architecture',
					period: 'Feb 2025 – Present',
					description:
						'Modernization of financial and tax-collection systems for the Government of Baja California Sur.',
					highlightLabel: 'Activities',
					highlights: [
						'Contributed to the migration and modernization of the financial system in Baja California Sur.',
						'End-to-end development of new modules connecting internal operations with a clear user experience.',
						'Built real-time dashboards and interactive maps to streamline reporting and cross-department decisions.',
						'Defined validation rules and data safeguards to prevent errors across thousands of daily transactions and filings.',
					],
					stack: ['Java', 'Maven', 'PostgreSQL', 'Spring Boot', 'Oracle', 'Bootstrap', 'JavaScript'],
				},
			] satisfies ExperienceItem[],
		},
		education: {
			heading: 'Education',
			items: [
				{
					school: 'Universidad Autónoma de Baja California Sur',
					degree: 'B.A. in Communication Sciences',
					period: 'Aug 2019 – Aug 2023',
				},
				{
					school: 'Universidad Autónoma de Baja California Sur',
					degree: 'B.S. in Software Development Engineering',
					period: 'Aug 2021 – Aug 2026',
				},
			] satisfies EducationItem[],
		},
		projectsPage: {
			heading: 'All Projects',
			back: '← Back',
			closePreview: 'Close preview',
			closeProjectPrefix: 'Close preview for',
			items: [
				{
					title: 'Specere',
					category: 'Android App & Web Platform',
					description:
						'Native mobile app for searching supermarket and pharmacy products, comparing real-time prices across local chains, and browsing nearby deals.',
					stack: ['Kotlin', 'Jetpack Compose', 'Supabase', 'Cloudflare'],
					featured: true,
				},
				{
					title: 'Sorbo',
					category: 'Branding & Merch Design',
					description: 'Logo, color palette, and brand identity for a local beverage brand.',
					stack: ['Branding', 'Merch Design', 'Identity'],
					previewImg: '/assets/sorbo-branding.webp',
				},
				{
					title: 'Numerical Methods',
					category: 'Engineering Tool',
					description:
						'Interactive application to solve and visualize numerical analysis algorithms step by step for engineering.',
					stack: ['Algorithms', 'Visualization', 'Web'],
					repoUrl: 'https://github.com/danielaguilera-dev/metodosNumericos',
					previewImg: '/assets/metodosnumericos.webp',
				},
				{
					title: 'Scrapulpo',
					category: 'Automation',
					description:
						'Automated web data extraction and structuring tool for price monitoring and dynamic product catalogs.',
					stack: ['Python', 'Automation', 'Data Extraction'],
					repoUrl: 'https://github.com/danielaguilera-dev/scraPulpo',
					previewImg: '/assets/scrapulpo.webp',
				},
				{
					title: 'BiciSpa',
					category: 'Web Platform',
					description:
						'Management and booking platform for a specialized bicycle maintenance and repair shop with service history and real-time inventory.',
					stack: ['Web', 'Booking', 'Inventory'],
					repoUrl: 'https://github.com/danielaguilera-dev/biciSpa_lp',
					previewImg: '/assets/bicispa.webp',
				},
				{
					title: 'Brand Identity Manuals — UABCS (CEaD & DDIE)',
					category: 'Brand Design',
					description:
						'Visual identity design, grid systems, typography, and complete institutional brand manuals for departments at Universidad Autónoma de Baja California Sur.',
					stack: ['Brand Design', 'Identity Manual', 'Illustrator'],
				},
			] satisfies ProjectItem[],
		},
	},
	es: {
		seo: {
			homeTitle: 'Daniel Aguilera — Desarrollador Full-Stack y Diseñador de Marca en La Paz, B.C.S.',
			homeDescription:
				'Desarrollador de software full-stack (Kotlin, Java, Astro, PostgreSQL) y diseñador de identidad visual en La Paz, B.C.S., México. Atención local y remota en todo México y EE. UU.',
			projectsTitle: 'Proyectos — Daniel Aguilera | Portafolio de Software y Diseño de Marca',
			projectsDescription:
				'Proyectos de ingeniería de software, Android, automatización e identidad de marca de Daniel Aguilera en La Paz, B.C.S., México.',
			notFoundTitle: 'Página no encontrada — Daniel Aguilera',
			notFoundDescription: 'La página que buscas no existe o fue movida.',
		},
		nav: {
			about: 'Sobre mí',
			projects: 'Proyectos',
			experience: 'Experiencia',
			education: 'Educación',
			downloadCv: 'Descargar CV',
			switchLabel: 'EN',
			switchAria: 'Switch to English',
			openMenu: 'Abrir menú de navegación',
			closeMenu: 'Cerrar menú de navegación',
		},
		hero: {
			whatsappUrl:
				'https://wa.me/526123484594?text=Hola%20Daniel%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20platicar%20sobre%20un%20proyecto.',
			emailSubject: 'Consulta%20de%20proyecto%20%E2%80%94%20danielaguilera.dev',
			srPrefix: 'Daniel Aguilera — ',
			roleLine1: 'SOFTWARE',
			roleLine2: 'DEVELOPER',
			roleAnd: 'AND ',
			roleLine3: 'DESIGNER',
			contactMe: 'Contáctame',
			verified: 'Verified Google developer',
			bio: 'Desarrollador full-stack y diseñador creando sistemas financieros confiables, identidades de marca y productos digitales centrados en el usuario.',
		},
		lastProjects: {
			role: 'Creador y Desarrollador Principal',
			descriptionPrefix: 'Para crear Specere, se necesitó prestar atención a un problema recurrente: ',
			descriptionQuote: '"¿Por qué todo está tan caro?"',
			descriptionSuffix: ' Ahora, todos los habitantes de mi ciudad pueden elegir el precio más barato antes de hacer sus compras.',
			seeMore: 'Ver más...',
			videoTitle: 'Specere — Demo de la App',
			blueprintsTitle: 'Specere — Planos',
			blueprintsAlt: 'Planos dibujados a mano de Specere',
		},
		experience: {
			heading: 'Experiencia',
			prevPage: 'Página anterior',
			nextPage: 'Página siguiente',
			items: [
				{
					id: 'exp-1',
					year: '2022',
					title: 'Diseñador de marca — Universidad Autónoma de Baja California Sur',
					role: 'Diseñador de Marca',
					period: '2022 · UABCS',
					description:
						'Diseño de identidad visual y manuales de marca institucionales para dependencias de la Universidad Autónoma de Baja California Sur.',
					highlightLabel: 'Actividades',
					highlights: [
						'Diseño de identidad visual y manual de identidad para CEaD (UABCS).',
						'Desarrollo de sistema gráfico y manual de identidad para DDIE (UABCS).',
					],
					stack: ['Brand Design', 'Identity Manual', 'Illustrator', 'UABCS'],
					gallery: {
						row2: [
							{ src: ceadPages[0], alt: 'Manual de Identidad CEaD UABCS', pages: ceadPages },
							{ src: ddiePages[0], alt: 'Manual de Identidad DDIE UABCS', pages: ddiePages },
						],
					},
				},
				{
					id: 'exp-2',
					year: '2023',
					title: 'Asistente y traductor personal — Programa de intercambio UABCS × Tottori',
					role: 'Asistente y Traductor Personal',
					period: 'Ago 2023 – Sep 2023 · 2 meses',
					description:
						'Brindar a estudiantes de UABCS y la Universidad de Tottori herramientas para fortalecer la colaboración y el trabajo en equipo intercultural.',
					highlightLabel: 'Actividades',
					highlights: [
						'Asistencia y traducción personal para estudiantes de UABCS y la Universidad de Tottori.',
						'Facilitación de herramientas para fortalecer la colaboración y el trabajo en equipo intercultural.',
					],
					stack: ['Translation', 'Collaboration', 'Teamwork', 'UABCS × Tottori'],
					gallery: {
						row1: { src: '/assets/lapaz.webp', alt: 'La Paz, B.C.S.' },
						row2: [
							{ src: '/assets/certified.webp', alt: 'Certificado del programa' },
							{ src: '/assets/final.webp', alt: 'Foto grupal de cierre del programa' },
						],
					},
				},
				{
					id: 'exp-3',
					year: '2024',
					title: 'Supervisor de operaciones y calidad — Instituto Estatal Electoral, La Paz, B.C.S.',
					role: 'Supervisor de Operaciones y Calidad',
					period: 'May 2024 – Jun 2024',
					description:
						'Supervisión operativa y verificación del sistema de votación electrónica durante el proceso electoral.',
					highlightLabel: 'Actividades',
					highlights: [
						'Supervisión completa de pruebas y simulacros para el sistema de votación electrónica, asegurando operación continua al 100% y datos exactos durante jornadas de alta demanda.',
						'Capacitación y acompañamiento a más de 30 integrantes del equipo operativo, estableciendo flujos claros que eliminaron errores de captura bajo tiempos límite estrictos.',
					],
					stack: ['QA Testing', 'Stress Testing', 'Operations', 'Training'],
				},
				{
					id: 'exp-4',
					year: '2025 - presente',
					title: 'Desarrollador full-stack en sistemas financieros — Dirección General de Informática de B.C.S.',
					role: 'Desarrollador Java Microservicios/Web – Arquitectura JSP-Servlet',
					period: 'Feb 2025 – Presente',
					description:
						'Modernización de sistemas financieros y de recaudación para el Gobierno de Baja California Sur.',
					highlightLabel: 'Actividades',
					highlights: [
						'Participación en la migración y modernización del sistema financiero en Baja California Sur.',
						'Desarrollo integral de nuevos módulos conectando la operación interna con una experiencia clara para el usuario.',
						'Creación de tableros de control y mapas interactivos en tiempo real para agilizar reportes y decisiones entre departamentos.',
						'Definición de reglas de validación y resguardo de datos para evitar errores en miles de trámites y movimientos diarios.',
					],
					stack: ['Java', 'Maven', 'PostgreSQL', 'Spring Boot', 'Oracle', 'Bootstrap', 'JavaScript'],
				},
			] satisfies ExperienceItem[],
		},
		education: {
			heading: 'Educación',
			items: [
				{
					school: 'Universidad Autónoma de Baja California Sur',
					degree: 'Licenciatura, Ciencias de la Comunicación',
					period: 'Ago 2019 – Ago 2023',
				},
				{
					school: 'Universidad Autónoma de Baja California Sur',
					degree: 'Licenciatura, Ingeniería en Desarrollo de Software',
					period: 'Ago 2021 – Ago 2026',
				},
			] satisfies EducationItem[],
		},
		projectsPage: {
			heading: 'Todos los proyectos',
			back: '← Volver',
			closePreview: 'Cerrar vista previa',
			closeProjectPrefix: 'Cerrar vista previa de',
			items: [
				{
					title: 'Specere',
					category: 'App Android y Plataforma Web',
					description:
						'Aplicación móvil nativa para buscar productos de supermercado y farmacia, comparar precios en tiempo real entre cadenas locales y consultar ofertas cercanas.',
					stack: ['Kotlin', 'Jetpack Compose', 'Supabase', 'Cloudflare'],
					featured: true,
				},
				{
					title: 'Sorbo',
					category: 'Branding y Diseño de Merch',
					description: 'Logo, colorimetría e imagen de marca de bebidas local.',
					stack: ['Branding', 'Merch Design', 'Identity'],
					previewImg: '/assets/sorbo-branding.webp',
				},
				{
					title: 'Métodos Numéricos',
					category: 'Herramienta de Ingeniería',
					description:
						'Aplicación interactiva para resolver y visualizar algoritmos de análisis numérico paso a paso en ingeniería.',
					stack: ['Algorithms', 'Visualization', 'Web'],
					repoUrl: 'https://github.com/danielaguilera-dev/metodosNumericos',
					previewImg: '/assets/metodosnumericos.webp',
				},
				{
					title: 'Scrapulpo',
					category: 'Automatización',
					description:
						'Herramienta automatizada de extracción y estructuración de datos web para monitoreo de precios y catálogos dinámicos.',
					stack: ['Python', 'Automation', 'Data Extraction'],
					repoUrl: 'https://github.com/danielaguilera-dev/scraPulpo',
					previewImg: '/assets/scrapulpo.webp',
				},
				{
					title: 'BiciSpa',
					category: 'Plataforma Web',
					description:
						'Plataforma de gestión y reservas para taller especializado en mantenimiento y reparación de bicicletas con historial de servicio e inventario en tiempo real.',
					stack: ['Web', 'Booking', 'Inventory'],
					repoUrl: 'https://github.com/danielaguilera-dev/biciSpa_lp',
					previewImg: '/assets/bicispa.webp',
				},
				{
					title: 'Manuales de Identidad — UABCS (CEaD & DDIE)',
					category: 'Diseño de Marca',
					description:
						'Diseño de identidad visual, retículas, tipografía y manuales institucionales completos para dependencias de la Universidad Autónoma de Baja California Sur.',
					stack: ['Brand Design', 'Identity Manual', 'Illustrator'],
				},
			] satisfies ProjectItem[],
		},
	},
} as const;
