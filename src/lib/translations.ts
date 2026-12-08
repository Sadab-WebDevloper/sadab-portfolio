export type LanguageCode = 'en' | 'de' | 'fr' | 'es' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeName: string;
  short: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English', short: 'EN' },
  { code: 'de', label: 'German', nativeName: 'Deutsch', short: 'DE' },
  { code: 'fr', label: 'French', nativeName: 'Français', short: 'FR' },
  { code: 'es', label: 'Spanish', nativeName: 'Español', short: 'ES' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी', short: 'HI' },
];

export interface Translations {
  nav: {
    subtitle: string;
    about: string;
    skills: string;
    experience: string;
    work: string;
    services: string;
    contact: string;
    letsTalk: string;
  };
  hero: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    headlineLine3: string;
    bioPrefix: string;
    bioSuffix: string;
    ctaWork: string;
    ctaCv: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    liquidReveal: string;
    moveCursor: string;
  };
  about: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    toolsLabel: string;
  };
  experience: {
    eyebrow: string;
    title: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  services: {
    eyebrow: string;
    title: string;
  };
  resume: {
    eyebrow: string;
    title: string;
    academicTitle: string;
    whyTitle: string;
    downloadCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    sendingButton: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const translations: Record<LanguageCode, Translations> = {
  en: {
    nav: {
      subtitle: 'Full Stack Developer',
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      work: 'Work',
      services: 'Services',
      contact: 'Contact',
      letsTalk: "Let's Talk",
    },
    hero: {
      badge: 'Available for new opportunities',
      headlineLine1: 'CRAFTING',
      headlineLine2: 'SCALABLE',
      headlineLine3: 'WEB SYSTEMS.',
      bioPrefix: "I'm",
      bioSuffix:
        ', a Full Stack Engineer specializing in Next.js, React, Node.js, and modern design systems—bridging refined aesthetics with production-grade architecture.',
      ctaWork: 'Explore Selected Work',
      ctaCv: 'Download CV',
      stat1Label: 'Experience',
      stat2Label: 'Shipped Projects',
      stat3Label: 'Next.js & TypeScript',
      liquidReveal: 'Liquid Reveal',
      moveCursor: 'Move Cursor',
    },
    about: {
      eyebrow: 'About',
      titlePrefix: 'About',
      titleAccent: 'Me',
      p1: "I'm Mohmad Sadab Mamu, a Full Stack Engineer focused on architecting scalable web products, resilient backend systems, and cohesive digital experiences from concept to production.",
      p2: 'With strong expertise across the MERN stack, Next.js, TypeScript, and relational/NoSQL databases, I design modular system architectures with clear separation of concerns—covering API design, authentication flows, state management, and structured data modeling built to grow alongside user demand.',
      p3: 'On the frontend, I translate complex product requirements into reusable design systems and responsive, accessible interfaces. I prioritize Core Web Vitals, clean maintainable code, and automated CI/CD workflows so every release remains fast, reliable, and easy to evolve.',
      p4: 'Whether collaborating with cross-functional teams or driving end-to-end product builds, I combine pragmatic engineering judgment with a continuous commitment to modern web standards.',
    },
    skills: {
      eyebrow: 'Technical Matrix',
      title: 'Stack & Capabilities',
      subtitle:
        'Core languages, frameworks, and infrastructure tools I use to ship fast, maintainable production software.',
      toolsLabel: 'tools',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Industry Experience',
    },
    projects: {
      eyebrow: 'Selected Work',
      title: 'Featured Projects',
      subtitle:
        'Full-stack products and interactive web applications engineered from concept to deployment.',
    },
    services: {
      eyebrow: 'Services',
      title: 'How I Help Teams Ship',
    },
    resume: {
      eyebrow: 'Credentials',
      title: 'Education & Resume',
      academicTitle: 'Academic Background',
      whyTitle: 'Why Work With Me',
      downloadCta: 'Download Full Resume',
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's build something remarkable.",
      subtitle:
        'Have a project in mind or looking for a Full Stack Engineer? Reach out directly or send a message through the form.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter Your Name',
      emailFieldLabel: 'Your Email',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Project Inquiry',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project...',
      sendButton: 'Send Message',
      sendingButton: 'Sending...',
    },
    footer: {
      tagline: 'Full Stack Engineer — MERN, Next.js & Modern Web Systems.',
      rights: 'All rights reserved.',
    },
  },
  de: {
    nav: {
      subtitle: 'Full-Stack-Entwickler',
      about: 'Über mich',
      skills: 'Fähigkeiten',
      experience: 'Erfahrung',
      work: 'Projekte',
      services: 'Leistungen',
      contact: 'Kontakt',
      letsTalk: 'Kontaktieren',
    },
    hero: {
      badge: 'Verfügbar für neue Projekte',
      headlineLine1: 'SKALIERBARE',
      headlineLine2: 'WEB-SYSTEME',
      headlineLine3: 'ENTWICKELN.',
      bioPrefix: 'Ich bin',
      bioSuffix:
        ', ein Full-Stack-Entwickler spezialisiert auf Next.js, React, Node.js und moderne Design-Systeme – eine Verbindung aus klarem Design und produktionsreifer Architektur.',
      ctaWork: 'Projekte ansehen',
      ctaCv: 'Lebenslauf laden',
      stat1Label: 'Erfahrung',
      stat2Label: 'Veröffentlichte Projekte',
      stat3Label: 'Next.js & TypeScript',
      liquidReveal: 'Liquid-Effekt',
      moveCursor: 'Maus bewegen',
    },
    about: {
      eyebrow: 'Über mich',
      titlePrefix: 'Über',
      titleAccent: 'Mich',
      p1: 'Ich bin Mohmad Sadab Mamu, ein Full-Stack-Entwickler mit Fokus auf skalierbare Webprodukte, robuste Backend-Systeme und durchdachte digitale Erlebnisse vom Konzept bis zur Produktion.',
      p2: 'Mit fundierter Erfahrung im MERN-Stack, Next.js, TypeScript sowie relationalen und NoSQL-Datenbanken entwerfe ich modulare Systemarchitekturen mit klarer Trennung der Zuständigkeiten – von API-Design und Authentifizierung bis zu strukturierter Datenmodellierung.',
      p3: 'Im Frontend übersetze ich komplexe Produktanforderungen in wiederverwendbare Design-Systeme und barrierefreie, responsive Oberflächen. Dabei lege ich Wert auf Core Web Vitals, sauberen Code und automatisierte CI/CD-Workflows.',
      p4: 'Ob in interdisziplinären Teams oder bei End-to-End-Produktentwicklungen – ich verbinde pragmatische Engineering-Entscheidungen mit modernen Webstandards.',
    },
    skills: {
      eyebrow: 'Tech-Matrix',
      title: 'Technologien & Kompetenzen',
      subtitle:
        'Sprachen, Frameworks und Infrastruktur-Tools für schnelle, wartbare Produktionssoftware.',
      toolsLabel: 'Tools',
    },
    experience: {
      eyebrow: 'Erfahrung',
      title: 'Berufserfahrung',
    },
    projects: {
      eyebrow: 'Ausgewählte Arbeiten',
      title: 'Ausgewählte Projekte',
      subtitle:
        'Full-Stack-Produkte und interaktive Webanwendungen vom Konzept bis zum Deployment.',
    },
    services: {
      eyebrow: 'Leistungen',
      title: 'Wie ich Teams unterstütze',
    },
    resume: {
      eyebrow: 'Qualifikationen',
      title: 'Ausbildung & Lebenslauf',
      academicTitle: 'Akademischer Werdegang',
      whyTitle: 'Warum mit mir arbeiten',
      downloadCta: 'Lebenslauf herunterladen',
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Lassen Sie uns Großartiges bauen.',
      subtitle:
        'Sie planen ein Projekt oder suchen einen Full-Stack-Entwickler? Schreiben Sie mir direkt oder nutzen Sie das Formular.',
      emailLabel: 'E-Mail',
      phoneLabel: 'Telefon',
      locationLabel: 'Standort',
      nameLabel: 'Ihr Name',
      namePlaceholder: 'Namen eingeben',
      emailFieldLabel: 'Ihre E-Mail',
      subjectLabel: 'Betreff',
      subjectPlaceholder: 'Projektanfrage',
      messageLabel: 'Nachricht',
      messagePlaceholder: 'Erzählen Sie mir von Ihrem Projekt...',
      sendButton: 'Nachricht senden',
      sendingButton: 'Wird gesendet...',
    },
    footer: {
      tagline: 'Full-Stack-Entwickler — MERN, Next.js & Moderne Websysteme.',
      rights: 'Alle Rechte vorbehalten.',
    },
  },
  fr: {
    nav: {
      subtitle: 'Développeur Full Stack',
      about: 'À propos',
      skills: 'Compétences',
      experience: 'Expérience',
      work: 'Projets',
      services: 'Services',
      contact: 'Contact',
      letsTalk: 'Discutons',
    },
    hero: {
      badge: 'Disponible pour de nouvelles opportunités',
      headlineLine1: 'CRÉER DES',
      headlineLine2: 'SYSTÈMES WEB',
      headlineLine3: 'ÉVOLUTIFS.',
      bioPrefix: 'Je suis',
      bioSuffix:
        ', ingénieur Full Stack spécialisé en Next.js, React, Node.js et design systems modernes, alliant esthétique soignée et architecture de production.',
      ctaWork: 'Voir les projets',
      ctaCv: 'Télécharger le CV',
      stat1Label: 'Expérience',
      stat2Label: 'Projets livrés',
      stat3Label: 'Next.js & TypeScript',
      liquidReveal: 'Révélation Liquide',
      moveCursor: 'Bouger le curseur',
    },
    about: {
      eyebrow: 'À propos',
      titlePrefix: 'À propos de',
      titleAccent: 'Moi',
      p1: 'Je suis Mohmad Sadab Mamu, ingénieur Full Stack spécialisé dans la conception de produits web évolutifs, de systèmes backend résilients et d’expériences numériques cohérentes.',
      p2: 'Fort d’une solide expertise sur la stack MERN, Next.js, TypeScript et les bases de données SQL/NoSQL, je conçois des architectures modulaires couvrant API, authentification, gestion d’état et modélisation de données.',
      p3: 'Côté frontend, je transforme des besoins complexes en design systems réutilisables et interfaces accessibles, en priorisant les Core Web Vitals, un code propre et des workflows CI/CD automatisés.',
      p4: 'En équipe ou en autonomie complète, j’allie rigueur technique et engagement continu envers les standards modernes du web.',
    },
    skills: {
      eyebrow: 'Matrice Technique',
      title: 'Stack & Compétences',
      subtitle:
        'Langages, frameworks et outils d’infrastructure pour livrer des applications rapides et maintenables.',
      toolsLabel: 'outils',
    },
    experience: {
      eyebrow: 'Expérience',
      title: 'Expérience Professionnelle',
    },
    projects: {
      eyebrow: 'Travaux Choisis',
      title: 'Projets Phares',
      subtitle:
        'Produits full-stack et applications web interactives conçus de l’idée au déploiement.',
    },
    services: {
      eyebrow: 'Services',
      title: 'Comment j’aide les équipes',
    },
    resume: {
      eyebrow: 'Parcours',
      title: 'Formation & CV',
      academicTitle: 'Parcours Académique',
      whyTitle: 'Pourquoi collaborer',
      downloadCta: 'Télécharger le CV complet',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Construisons quelque chose d’exceptionnel.',
      subtitle:
        'Un projet en tête ou besoin d’un ingénieur Full Stack ? Contactez-moi directement via ce formulaire.',
      emailLabel: 'E-mail',
      phoneLabel: 'Téléphone',
      locationLabel: 'Localisation',
      nameLabel: 'Votre Nom',
      namePlaceholder: 'Entrez votre nom',
      emailFieldLabel: 'Votre E-mail',
      subjectLabel: 'Sujet',
      subjectPlaceholder: 'Demande de projet',
      messageLabel: 'Message',
      messagePlaceholder: 'Parlez-moi de votre projet...',
      sendButton: 'Envoyer le message',
      sendingButton: 'Envoi...',
    },
    footer: {
      tagline: 'Ingénieur Full Stack — MERN, Next.js & Systèmes Web Modernes.',
      rights: 'Tous droits réservés.',
    },
  },
  es: {
    nav: {
      subtitle: 'Desarrollador Full Stack',
      about: 'Sobre mí',
      skills: 'Habilidades',
      experience: 'Experiencia',
      work: 'Proyectos',
      services: 'Servicios',
      contact: 'Contacto',
      letsTalk: 'Hablemos',
    },
    hero: {
      badge: 'Disponible para nuevas oportunidades',
      headlineLine1: 'CREANDO',
      headlineLine2: 'SISTEMAS WEB',
      headlineLine3: 'ESCALABLES.',
      bioPrefix: 'Soy',
      bioSuffix:
        ', Ingeniero Full Stack especializado en Next.js, React, Node.js y sistemas de diseño modernos, uniendo estética refinada con arquitectura de producción.',
      ctaWork: 'Ver Proyectos',
      ctaCv: 'Descargar CV',
      stat1Label: 'Experiencia',
      stat2Label: 'Proyectos lanzados',
      stat3Label: 'Next.js & TypeScript',
      liquidReveal: 'Efecto Líquido',
      moveCursor: 'Mueve el cursor',
    },
    about: {
      eyebrow: 'Sobre mí',
      titlePrefix: 'Sobre',
      titleAccent: 'Mí',
      p1: 'Soy Mohmad Sadab Mamu, Ingeniero Full Stack enfocado en arquitecturas web escalables, sistemas backend sólidos y experiencias digitales cohesivas de principio a fin.',
      p2: 'Con sólida experiencia en MERN, Next.js, TypeScript y bases de datos SQL/NoSQL, diseño arquitecturas modulares con separación clara de responsabilidades: APIs, autenticación y modelado de datos.',
      p3: 'En el frontend transformo requisitos complejos en sistemas de diseño reutilizables e interfaces accesibles, priorizando Core Web Vitals, código limpio y flujos CI/CD automatizados.',
      p4: 'Tanto en equipos multidisciplinarios como en desarrollos integrales, combino criterio técnico práctico con estándares web modernos.',
    },
    skills: {
      eyebrow: 'Matriz Técnica',
      title: 'Stack y Capacidades',
      subtitle:
        'Lenguajes, frameworks y herramientas de infraestructura para entregar software rápido y mantenible.',
      toolsLabel: 'herramientas',
    },
    experience: {
      eyebrow: 'Experiencia',
      title: 'Experiencia Laboral',
    },
    projects: {
      eyebrow: 'Trabajo Seleccionado',
      title: 'Proyectos Destacados',
      subtitle:
        'Productos full-stack y aplicaciones web interactivas diseñadas desde el concepto hasta el despliegue.',
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Cómo ayudo a los equipos',
    },
    resume: {
      eyebrow: 'Credenciales',
      title: 'Educación y CV',
      academicTitle: 'Formación Académica',
      whyTitle: 'Por qué trabajar conmigo',
      downloadCta: 'Descargar CV completo',
    },
    contact: {
      eyebrow: 'Contacto',
      title: 'Construyamos algo extraordinario.',
      subtitle:
        '¿Tienes un proyecto en mente o buscas un Ingeniero Full Stack? Escríbeme directamente o usa el formulario.',
      emailLabel: 'Correo',
      phoneLabel: 'Teléfono',
      locationLabel: 'Ubicación',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ingresa tu nombre',
      emailFieldLabel: 'Tu Correo',
      subjectLabel: 'Asunto',
      subjectPlaceholder: 'Consulta de proyecto',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre tu proyecto...',
      sendButton: 'Enviar Mensaje',
      sendingButton: 'Enviando...',
    },
    footer: {
      tagline: 'Ingeniero Full Stack — MERN, Next.js y Sistemas Web Modernos.',
      rights: 'Todos los derechos reservados.',
    },
  },
  hi: {
    nav: {
      subtitle: 'फुल स्टैक डेवलपर',
      about: 'परिचय',
      skills: 'कौशल',
      experience: 'अनुभव',
      work: 'प्रोजेक्ट्स',
      services: 'सेवाएं',
      contact: 'संपर्क',
      letsTalk: 'बात करें',
    },
    hero: {
      badge: 'नए अवसरों के लिए उपलब्ध',
      headlineLine1: 'स्केलेबल',
      headlineLine2: 'वेब सिस्टम्स',
      headlineLine3: 'का निर्माण।',
      bioPrefix: 'मैं',
      bioSuffix:
        ' हूँ, एक फुल स्टैक इंजीनियर जो Next.js, React, Node.js और आधुनिक डिज़ाइन सिस्टम्स में विशेषज्ञता रखता है।',
      ctaWork: 'प्रोजेक्ट्स देखें',
      ctaCv: 'CV डाउनलोड करें',
      stat1Label: 'अनुभव',
      stat2Label: 'पूर्ण प्रोजेक्ट्स',
      stat3Label: 'Next.js और TypeScript',
      liquidReveal: 'लिक्विड रिवील',
      moveCursor: 'कर्सर घुमाएं',
    },
    about: {
      eyebrow: 'परिचय',
      titlePrefix: 'मेरे',
      titleAccent: 'बारे में',
      p1: 'मैं मोहम्मद सादाब मामू हूँ, एक फुल स्टैक इंजीनियर जो स्केलेबल वेब प्रोडक्ट्स, मजबूत बैकएंड सिस्टम्स और बेहतरीन डिजिटल अनुभव बनाने पर केंद्रित है।',
      p2: 'MERN स्टैक, Next.js, TypeScript और SQL/NoSQL डेटाबेस में गहरी विशेषज्ञता के साथ, मैं मॉड्यूलर सिस्टम आर्किटेक्चर, API डिज़ाइन, ऑथेंटिकेशन और डेटा मॉडलिंग तैयार करता हूँ।',
      p3: 'फ्रंटएंड पर, मैं जटिल आवश्यकताओं को पुन: उपयोग योग्य डिज़ाइन सिस्टम्स और रिस्पॉन्सिव इंटरफेस में बदलता हूँ, साथ ही Core Web Vitals और CI/CD को प्राथमिकता देता हूँ।',
      p4: 'टीम के साथ काम करते हुए या एंड-टू-एंड प्रोजेक्ट बनाते हुए, मैं आधुनिक वेब मानकों के साथ व्यावहारिक इंजीनियरिंग को जोड़ता हूँ।',
    },
    skills: {
      eyebrow: 'तकनीकी कौशल',
      title: 'टेक स्टैक और क्षमताएं',
      subtitle: 'तेज़ और स्केलेबल सॉफ्टवेयर बनाने के लिए उपयोग की जाने वाली मुख्य तकनीकें।',
      toolsLabel: 'टूल्स',
    },
    experience: {
      eyebrow: 'अनुभव',
      title: 'कार्य अनुभव',
    },
    projects: {
      eyebrow: 'चयनित कार्य',
      title: 'प्रमुख प्रोजेक्ट्स',
      subtitle: 'कॉन्सेप्ट से लेकर डिप्लॉयमेंट तक बनाए गए फुल-स्टैक वेब एप्लिकेशन।',
    },
    services: {
      eyebrow: 'सेवाएं',
      title: 'मैं कैसे मदद करता हूँ',
    },
    resume: {
      eyebrow: 'योग्यता',
      title: 'शिक्षा और रिज्यूमे',
      academicTitle: 'शैक्षणिक पृष्ठभूमि',
      whyTitle: 'मेरे साथ क्यों काम करें',
      downloadCta: 'पूरा रिज्यूमे डाउनलोड करें',
    },
    contact: {
      eyebrow: 'संपर्क',
      title: 'आइए कुछ बेहतरीन बनाएं।',
      subtitle:
        'कोई प्रोजेक्ट दिमाग में है या फुल स्टैक इंजीनियर की तलाश है? सीधे संपर्क करें या फॉर्म भरें।',
      emailLabel: 'ईमेल',
      phoneLabel: 'फ़ोन',
      locationLabel: 'स्थान',
      nameLabel: 'आपका नाम',
      namePlaceholder: 'अपना नाम दर्ज करें',
      emailFieldLabel: 'आपका ईमेल',
      subjectLabel: 'विषय',
      subjectPlaceholder: 'प्रोजेक्ट पूछताछ',
      messageLabel: 'संदेश',
      messagePlaceholder: 'अपने प्रोजेक्ट के बारे में बताएं...',
      sendButton: 'संदेश भेजें',
      sendingButton: 'भेजा जा रहा है...',
    },
    footer: {
      tagline: 'फुल स्टैक इंजीनियर — MERN, Next.js और आधुनिक वेब सिस्टम्स।',
      rights: 'सर्वाधिकार सुरक्षित।',
    },
  },
};
