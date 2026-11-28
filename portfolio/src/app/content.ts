// Todos los textos del sitio. Al editar uno, actualizar los dos idiomas.
export type Lang = 'en' | 'es';

export interface Job {
  years: string;
  until: string;
  role: string;
  company: string;
  summary: string;
  highlights?: string[];
  tags: string;
}

export interface Content {
  title: string;
  skip: string;
  name: string;
  sections: string;
  nav: { work: string; tools: string; education: string; contact: string };
  langButton: { text: string; label: string };
  themeButton: { light: { text: string; label: string }; dark: { text: string; label: string } };
  kicker: string;
  headline: { start: string; emphasis: string };
  heroAlt: string;
  heroCaption: string;
  intro: string[];
  workTitle: string;
  jobs: Job[];
  photo: { section: string; quote: string; alt: string; caption: string };
  toolsTitle: string;
  tools: { name: string; items: string }[];
  mice: { section: string; quote: string; alt: string; caption: string; resized: string };
  educationTitle: string;
  education: { label: string; heading: string; text: string }[];
  contactTitle: string;
  contactText: string;
  coverImage: string;
  disclaimer: string;
}

const TAGS = {
  bank: 'Swift · UIKit · XCTest · Apollo GraphQL · Bitrise · Angular · NestJS · Redis',
  freelance: 'Web · Mobile',
  matchbook: 'Node.js · Express · PostgreSQL · Sequelize · Figma · Adobe XD',
  trust: 'Swift · UIKit · VIPER · MVVM · XCFrameworks · Fastlane',
  empirica: 'Python · Flutter · Firebase',
};

const TOOLS = [
  'Swift, UIKit, Flutter',
  'VIPER, MVVM, MVP, MVC, Coordinator',
  'TypeScript, Node.js, NestJS, Express, Angular, Web Components',
  'PostgreSQL, Redis, Firebase, Apollo GraphQL, REST',
  'XCTest, Quick, Nimble, Zephyr, Charles',
  'Bitrise, Fastlane, CocoaPods, Carthage, npm, TestFlight, App Store, Nullplatform',
  'Figma, Adobe XD',
];

const tools = (names: string[]) => names.map((name, i) => ({ name, items: TOOLS[i] }));

export const CONTENT: Record<Lang, Content> = {
  en: {
    title: 'Benjamin Caceres · Software Engineer',
    skip: 'Skip to content',
    name: 'Benjamin Caceres',
    sections: 'Sections',
    nav: { work: 'Work', tools: 'Tools', education: 'Education', contact: 'Contact' },
    langButton: { text: 'ES', label: 'ES: leer en español' },
    themeButton: {
      light: { text: 'Light', label: 'Light: switch to light mode' },
      dark: { text: 'Dark', label: 'Dark: switch to dark mode' },
    },
    kicker: 'iOS · Web · AI · UX',
    headline: { start: 'Software', emphasis: 'engineer.' },
    heroAlt: '1984 Macintosh computer: upright beige case with a small screen and a floppy disk slot',
    heroCaption: 'The idea still holds: technology adapts to people.',
    intro: [
      "I'm Benjamin, a senior software engineer in Valparaiso, with more than six years of experience in iOS development and several more building software for other platforms.",
      "I've worked on Banco Falabella's financial products, in apps with more than 3 million active users, and built SDKs for native and hybrid applications.",
      "I'm now expanding into backend, web technologies and artificial intelligence. I enjoy complex challenges and adapt easily to different teams.",
    ],
    workTitle: "Where I've worked.",
    jobs: [
      {
        years: '2023', until: '— today', role: 'Mobile Software Engineer (iOS)', company: 'Banco Falabella',
        summary: 'Financial products for Chile and Colombia. I led features in Credit Cards, Account Statements, Credit Limit Increase and Home, and volunteered as a mentor for new iOS developers.',
        highlights: [
          'Credit Cards and Account Statements in Chile, more than 3 million users',
          'Credit Limit Increase in Colombia, about 1 million users',
          'Partnerships and benefits carousel in Colombia',
          'Card settings and reissue in Colombia',
          'Credit card limit settings',
          'Apple Wallet integration',
        ],
        tags: TAGS.bank,
      },
      {
        years: '2022', until: '— today', role: 'Freelance Software Engineer', company: 'Self-employed',
        summary: 'Web and mobile software for businesses and entrepreneurs in Vina del Mar and Valparaiso.',
        tags: TAGS.freelance,
      },
      {
        years: '2021', until: '— 2025', role: 'Co-Founder', company: 'Matchbook Chile',
        summary: 'I led the development team of a marketplace for used books: planning, backend and prototypes.',
        tags: TAGS.matchbook,
      },
      {
        years: '2021', until: '— 2023', role: 'iOS Software Engineer', company: 'Trust Technologies',
        summary: 'iOS apps and internal SDKs for native and hybrid apps: authentication, biometric identity, device information, audits and notifications.',
        tags: TAGS.trust,
      },
      {
        years: '2020', until: '— 2021', role: 'Software Engineer', company: 'I. Municipalidad de Valparaiso',
        summary: 'Improvements to web platforms.',
        tags: 'Web',
      },
      {
        years: '2020', until: 'Jul — Dec', role: 'Software Engineer', company: 'Empirica',
        summary: 'Process automation with Python scripting and mobile app development with Flutter and Firebase.',
        tags: TAGS.empirica,
      },
    ],
    photo: {
      section: 'Photograph of the original Macintosh',
      quote: 'Design, logic and infrastructure. Parts of one system.',
      alt: 'Macintosh 128K with keyboard and mouse on a red background, showing a drawing on screen',
      caption: 'Macintosh 128K, January 1984. Photo: Bernard Gotfryd, public domain.',
    },
    toolsTitle: 'What I work with.',
    tools: tools(['iOS and mobile', 'Architecture', 'Web and backend', 'Data and integration', 'Testing and QA', 'Delivery', 'Design']),
    mice: {
      section: 'Photograph of two Macintosh mice',
      quote: "There's always something new to learn.",
      alt: 'Two original single-button Macintosh mice on a brown background',
      caption: 'Apple Macintosh M0100 mouse. Photo:',
      resized: 'resized.',
    },
    educationTitle: 'Where I learned.',
    education: [
      { label: '2025', heading: 'Computer Engineering studies', text: 'Universidad Andres Bello' },
      { label: '2016 — 2020', heading: 'University Technician in Computing', text: 'Universidad Tecnica Federico Santa Maria' },
      { label: 'Languages', heading: 'Three, to different degrees', text: 'Native Spanish, bilingual English and basic Portuguese.' },
      { label: 'Certifications', heading: 'Continuous learning', text: 'LLM Application Evaluation with LangSmith, Gen AI Academy (Ruta Devs), Python Essentials 1 and KOE Bilingual Program.' },
    ],
    contactTitle: "Let's talk.",
    contactText: "I'm open to international opportunities and relocation. Tell me what you want to build.",
    coverImage: 'Cover image',
    disclaimer: 'Personal site, not affiliated with Apple Inc.',
  },

  es: {
    title: 'Benjamín Cáceres · Ingeniero de Software',
    skip: 'Saltar al contenido',
    name: 'Benjamín Cáceres',
    sections: 'Secciones',
    nav: { work: 'Trabajo', tools: 'Herramientas', education: 'Formación', contact: 'Contacto' },
    langButton: { text: 'EN', label: 'EN: read in English' },
    themeButton: {
      light: { text: 'Claro', label: 'Claro: cambiar a modo claro' },
      dark: { text: 'Oscuro', label: 'Oscuro: cambiar a modo oscuro' },
    },
    kicker: 'iOS · Web · IA · UX',
    headline: { start: 'Ingeniero de', emphasis: 'software.' },
    heroAlt: 'Computador Macintosh de 1984: caja beige vertical con pantalla pequeña y ranura para disquete',
    heroCaption: 'La idea sigue vigente: la tecnología se adapta a las personas.',
    intro: [
      'Soy Benjamín, ingeniero de software senior en Valparaíso, con más de seis años de experiencia en desarrollo iOS y varios más creando software para otras plataformas.',
      'He trabajado en productos financieros de Banco Falabella, en aplicaciones con más de 3 millones de usuarios activos, y he desarrollado SDKs para aplicaciones nativas e híbridas.',
      'Hoy me estoy expandiendo hacia backend, tecnologías web e inteligencia artificial. Disfruto los desafíos complejos y me adapto con facilidad a distintos equipos.',
    ],
    workTitle: 'Dónde he trabajado.',
    jobs: [
      {
        years: '2023', until: '— hoy', role: 'Mobile Software Engineer (iOS)', company: 'Banco Falabella',
        summary: 'Productos financieros para Chile y Colombia. Lideré funcionalidades en Tarjetas de Crédito, Estados de Cuenta, Aumento de Cupo y Home, y fui mentor voluntario de nuevos desarrolladores iOS.',
        highlights: [
          'Tarjetas de Crédito y Estados de Cuenta en Chile, más de 3 millones de usuarios',
          'Aumento de Cupo en Colombia, cerca de 1 millón de usuarios',
          'Carrusel de alianzas y beneficios en Colombia',
          'Configuración y reemisión de tarjetas en Colombia',
          'Configuración de cupo de tarjeta de crédito',
          'Integración con Apple Wallet',
        ],
        tags: TAGS.bank,
      },
      {
        years: '2022', until: '— hoy', role: 'Freelance Software Engineer', company: 'Independiente',
        summary: 'Software web y mobile para negocios y emprendedores de Viña del Mar y Valparaíso.',
        tags: TAGS.freelance,
      },
      {
        years: '2021', until: '— 2025', role: 'Co-Founder', company: 'Matchbook Chile',
        summary: 'Dirigí el equipo de desarrollo de una plataforma de compra y venta de libros usados: planificación, backend y prototipos.',
        tags: TAGS.matchbook,
      },
      {
        years: '2021', until: '— 2023', role: 'iOS Software Engineer', company: 'Trust Technologies',
        summary: 'Aplicaciones iOS y SDKs internos para apps nativas e híbridas: autenticación, identidad biométrica, información de dispositivo, auditorías y notificaciones.',
        tags: TAGS.trust,
      },
      {
        years: '2020', until: '— 2021', role: 'Software Engineer', company: 'I. Municipalidad de Valparaíso',
        summary: 'Implementación de mejoras en plataformas web.',
        tags: 'Web',
      },
      {
        years: '2020', until: 'jul. — dic.', role: 'Software Engineer', company: 'Empírica',
        summary: 'Automatización de procesos con scripting en Python y desarrollo de aplicaciones móviles con Flutter y Firebase.',
        tags: TAGS.empirica,
      },
    ],
    photo: {
      section: 'Fotografía del Macintosh original',
      quote: 'Diseño, lógica e infraestructura. Partes de un mismo sistema.',
      alt: 'Macintosh 128K con teclado y mouse sobre fondo rojo, mostrando un dibujo en pantalla',
      caption: 'Macintosh 128K, enero de 1984. Foto: Bernard Gotfryd, dominio público.',
    },
    toolsTitle: 'Con qué trabajo.',
    tools: tools(['iOS y mobile', 'Arquitectura', 'Web y backend', 'Datos e integración', 'Testing y QA', 'Entrega', 'Diseño']),
    mice: {
      section: 'Fotografía de dos mouse de Macintosh',
      quote: 'Siempre hay algo nuevo que aprender.',
      alt: 'Dos mouse originales de Macintosh, de un solo botón, sobre fondo café',
      caption: 'Mouse Apple Macintosh M0100. Foto:',
      resized: 'redimensionada.',
    },
    educationTitle: 'Dónde aprendí.',
    education: [
      { label: '2025', heading: 'Estudios de Ingeniería en Computación e Informática', text: 'Universidad Andrés Bello' },
      { label: '2016 — 2020', heading: 'Técnico Universitario en Informática', text: 'Universidad Técnica Federico Santa María' },
      { label: 'Idiomas', heading: 'Tres, en distinto grado', text: 'Español nativo, inglés bilingüe y portugués básico.' },
      { label: 'Certificaciones', heading: 'Formación continua', text: 'LLM Application Evaluation with LangSmith, Gen AI Academy (Ruta Devs), Python Essentials 1 y KOE Programa Bilingüe.' },
    ],
    contactTitle: 'Conversemos.',
    contactText: 'Estoy abierto a oportunidades internacionales y a reubicarme. Cuéntame qué quieres construir.',
    coverImage: 'Imagen de portada',
    disclaimer: 'Sitio personal sin relación con Apple Inc.',
  },
};
