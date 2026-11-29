export type Lang = "es" | "en";

// El bloque "es" contiene los textos actuales de la landing, verbatim.
// El bloque "en" es la traducción natural, directa y técnica.
// Nombres propios (Guille Trobiani, Catalix, Costo Repostero, Mary a la Masa)
// e importes en US$ no se traducen.

const es = {
  metadata: {
    title: "Guille Trobiani — Desarrollador de Software",
    description:
      "Construyo sistemas a medida y webs para negocios. Del diagnóstico a producción, trabajando directo con vos.",
  },
  nav: {
    links: [
      { name: "Inicio", href: "#" },
      { name: "Servicios", href: "#servicios" },
      { name: "Trabajos", href: "#proyectos" },
      { name: "Planes", href: "#planes" },
      { name: "Sobre mí", href: "#sobre-mi" },
      { name: "Preguntas", href: "#preguntas" },
      { name: "Contacto", href: "#contacto" },
    ],
    cta: "Hablemos",
    ctaSecondary: "Ver proyectos",
  },
  hero: {
    eyebrow: "// DESARROLLADOR DE SOFTWARE · FUNDADOR DE XORA",
    badge: "DISPONIBLE PARA PROYECTOS",
    headline: {
      pre: "Construyo sistemas",
      highlight: "a medida",
      mid: "y webs",
      post: "para negocios",
    },
    paragraph:
      "Desarrollo software a medida para resolver necesidades concretas de tu negocio. Pienso cada proyecto desde tu marca y tus clientes, y lo trabajamos juntos de principio a fin.",
    ctaPrimary: "Hablemos de tu proyecto",
    ctaSecondary: "Ver proyectos",
    cards: [
      { tag: "// TECNOLOGÍA", title: "Fullstack Moderno", stack: "Next.js 15 · TypeScript · Tailwind · Node" },
      { tag: "// AUTOMATIZACIÓN", title: "Agentes & Flujos IA", stack: "OpenAI · n8n · WhatsApp Business API" },
      { tag: "// BASE DE DATOS", title: "Escalabilidad & Datos", stack: "PostgreSQL · Supabase · Redis · Cloudflare" },
    ],
  },
  services: {
    eyebrow: "01 · SERVICIOS",
    title: "Software pensado para problemas reales.",
    description: "Soluciones a medida para empresas que quieren moverse más rápido y sin fricciones.",
    cardCta: "Quiero este servicio",
    items: [
      {
        number: "01",
        title: "Sistemas a medida",
        description: "Software diseñado alrededor de cómo trabaja cada negocio.",
        tags: ["Gestión", "Dashboards", "Integraciones"],
      },
      {
        number: "02",
        title: "Desarrollo web",
        description: "Sitios y experiencias web para negocios, empresas y productos.",
        tags: ["Landing pages", "Catálogos", "SEO"],
      },
      {
        number: "03",
        title: "IA y automatización",
        description: "Automatización de tareas e integración de herramientas para mejorar procesos.",
        tags: ["Agentes IA", "Workflows", "APIs"],
      },
    ],
  },
  trabajos: {
    eyebrow: "02 · TRABAJOS",
    title: "Trabajos reales, corriendo en producción.",
    description:
      "Sistemas y webs desarrollados para resolver desafíos concretos de negocios distintos, funcionando hoy en producción y generando valor real.",
    items: [
      {
        category: "SAAS MULTI-TENANT & CATÁLOGOS DIGITALES",
        name: "Catalix",
        description:
          "SaaS multi-tenant de catálogos digitales con panel de administración, compresión de imágenes WebP del lado del cliente, precios por variantes y cierre de pedidos por WhatsApp.",
        tags: ["Next.js", "TypeScript", "Supabase", "WhatsApp API"],
        cta: "Visitar catalix.app",
        plan: { label: "Plan Dinámica", premium: false },
      },
      {
        category: "HERRAMIENTA DE GESTIÓN & ESCALABILIDAD",
        name: "Costo Repostero",
        description:
          "Herramienta especializada para calcular costos exactos de ingredientes, mermas de producción y márgenes de ganancia reales en gastronomía dulce y panadería.",
        tags: ["TypeScript", "React", "Calculadoras dinámicas", "Export PDF/Excel"],
        cta: "Visitar costorepostero.com",
        plan: { label: "Plan Premium", premium: true },
      },
      {
        category: "DESARROLLO WEB & CATÁLOGO DIGITAL",
        name: "Mary a la Masa",
        description:
          "Catálogo digital de alta conversión y experiencia visual fluida para panadería artesanal. Optimizado para smartphones con ruteo directo a pedidos de WhatsApp.",
        tags: ["Web Design", "Mobile First", "SEO Local", "Fast CDN"],
        cta: "Visitar maryalamasa.com",
        plan: { label: "Plan Dinámica", premium: false },
      },
    ],
  },
  plans: {
    eyebrow: "PLANES",
    title: "Elegí cómo querés empezar",
    description:
      "Todos los planes incluyen diseño propio, versión para celular, dominio y hosting el primer año. Si tu negocio crece, ampliamos sobre lo que ya tenés.",
    items: [
      {
        name: "Estándar",
        price: "US$ 349",
        period: "pago único",
        description: "Para que te encuentren y te consulten",
        items: [
          "Una página clara que explica qué hacés y por qué elegirte",
          "Consultas directas por WhatsApp y formulario",
          "Preparada para Google y para compartir en redes",
          "Dominio y hosting el primer año",
        ],
        cta: "Empezar con Estándar",
        waMessage: "Hola! Me interesa el plan Estándar para mi negocio.",
        featured: false,
      },
      {
        name: "Dinámica",
        price: "US$ 749",
        period: "pago único",
        description: "Para mostrar tu oferta y mantenerla al día",
        items: [
          "Todo lo de la Estándar",
          "Catálogo de productos o servicios",
          "Panel simple para actualizar fotos y precios desde el celular",
          "Hasta 5 secciones",
        ],
        cta: "Empezar con Dinámica",
        waMessage: "Hola! Me interesa el plan Dinámica para mi negocio.",
        featured: true,
      },
      {
        name: "Premium",
        price: "US$ 1.390",
        period: "pago único",
        description: "Para vender y cobrar online",
        items: [
          "Todo lo de la Dinámica",
          "Carrito y cobro con Mercado Pago",
          "Stock, pedidos y envíos en el mismo panel",
          "Cupones y avisos automáticos por mail",
        ],
        cta: "Empezar con Premium",
        waMessage: "Hola! Me interesa el plan Premium para vender y cobrar online.",
        featured: false,
      },
      {
        name: "A medida",
        price: "A cotizar",
        period: null,
        description: "Para ideas que no entran en un plan",
        items: [
          "Apps y plataformas con usuarios propios",
          "Inteligencia artificial aplicada a tu negocio",
          "Integraciones con tus sistemas",
          "Acompañamiento mensual opcional",
        ],
        cta: "Contame tu idea",
        waMessage: "Hola! Tengo una idea que no entra en un plan y quiero contarte qué necesito.",
        featured: false,
      },
    ],
    impulso: {
      eyebrow: "// IMPULSO INICIAL",
      title: "Un impulso para negocios que recién empiezan",
      text: "Si estás lanzando tu emprendimiento y el presupuesto todavía no acompaña, escribime. Tengo condiciones especiales para negocios nuevos, para que arranques con una web profesional desde el primer día.",
      button: "Consultar condiciones",
      waMessage:
        "Hola! Estoy lanzando un emprendimiento y quiero consultar por las condiciones especiales para negocios nuevos.",
    },
    badge: "LA MÁS ELEGIDA",
  },
  process: {
    eyebrow: "03 · PROCESO",
    title: "Del problema al software.",
    description: "Trabajo directo, alcance cerrado y entregado en semanas, no en meses.",
    phaseLabel: "FASE",
    cta: "Empecemos a trabajar juntos",
    steps: [
      { number: "01", title: "Entender", description: "Conocer el negocio, el problema y qué necesita realmente." },
      { number: "02", title: "Diseñar", description: "Definir la solución antes de empezar a construir." },
      { number: "03", title: "Construir", description: "Desarrollar y probar el software." },
      { number: "04", title: "Lanzar", description: "Poner la solución en funcionamiento y seguir mejorándola." },
    ],
  },
  about: {
    eyebrow: "// 04 · SOBRE MÍ",
    title: "Soy Guille.",
    subtitle: "Desarrollador de software y fundador enfocado en resolver problemas de negocio reales.",
    location: "Salta, Argentina",
    role1: "Fundador & Creador de Productos",
    role2: "Desarrollador de Software & Creador de Productos",
    tagline: "Comprometido con que tu negocio genere más valor",
    codeFocus: ["Software", "IA", "Web"],
    bullets: [
      [
        { text: "Fundador de ", hl: false },
        { text: "Xora", hl: true },
        { text: ", empresa dedicada a construir sistemas a medida, automatizaciones e infraestructura web para negocios que buscan escalar.", hl: false },
      ],
      [
        { text: "Me interesa entender a fondo el problema antes de escribir tecnología: ", hl: false },
        { text: "la mejor solución suele ser la más simple, rápida y robusta.", hl: true },
      ],
      [
        { text: "Especializado en arquitecturas fullstack modernas (Next.js, Node, Python, TypeScript), integraciones de APIs complejas y agentes de IA aplicados a flujos operativos.", hl: false },
      ],
      [
        { text: "Trabajo directo con dueños y líderes de producto. Comunicación transparente, tiempos claros y entregas sin burocracia de por medio.", hl: false },
      ],
    ],
    linkedin: "Conectemos en LinkedIn",
  },
  xora: {
    eyebrow: "// EMPRESA & PRODUCT BUILDER",
    title: "También estoy construyendo Xora.",
    paragraph:
      "Xora es mi empresa de desarrollo de software, enfocada en sistemas a medida, desarrollo web, IA y automatización.",
    tags: ["● Sistemas a Medida", "● Automatización & Agentes", "● Webs de Alta Conversión"],
    cta: "Conocer Xora (xora.com.ar)",
  },
  faq: {
    eyebrow: "PREGUNTAS FRECUENTES",
    title: "Preguntas frecuentes",
    description: "Lo que conviene saber antes de empezar.",
    items: [
      {
        q: "¿Cómo arrancamos un proyecto?",
        a: "Me escribís por WhatsApp o desde el formulario y coordinamos una charla inicial sin cargo. De ahí sale una propuesta con alcance, precio y tiempos por escrito, antes de escribir una sola línea de código.",
      },
      {
        q: "¿Cuánto tarda una web o un sistema?",
        a: "Orientativo: una web Estándar se entrega en 2 a 3 semanas y una Dinámica en 4 a 6. Los proyectos a medida se dividen en hitos para que veas avance real desde la primera semana.",
      },
      {
        q: "¿El dominio y el hosting son míos?",
        a: "Sí. El primer año va incluido en todos los planes y lo gestiono por vos, pero todo queda registrado a tu nombre. Después lo renovás a costo real, sin ataduras.",
      },
      {
        q: "¿Puedo actualizar el contenido yo mismo?",
        a: "En los planes Dinámica y Premium sí: tenés un panel simple para cambiar fotos, precios y textos desde el celular, sin tocar código ni depender de nadie.",
      },
      {
        q: "¿Y si quiero vender o recibir pedidos?",
        a: "Se puede empezar con una web y evolucionar hacia un catálogo digital con pedidos por WhatsApp, panel de administración y precios por variantes. El sistema crece con tu negocio, sin rehacer desde cero.",
      },
      {
        q: "¿Cómo son los pagos?",
        a: "Los planes se abonan 50% al arrancar y 50% al publicar. En proyectos a medida se define un plan por hitos, siempre por escrito y antes de cada etapa.",
      },
      {
        q: "¿Con quién trabajo durante el proyecto?",
        a: "Conmigo, directo. No hay intermediarios ni capas de gestión: hablás con la misma persona que diseña, programa y publica tu proyecto.",
      },
    ],
    garantias: [
      {
        title: "Charla inicial sin cargo",
        text: "Me contás tu idea y te digo con honestidad si es para mí, sin compromiso.",
      },
      {
        title: "Alcance claro desde el inicio",
        text: "Sabés qué incluye, qué no y cuánto cuesta antes de arrancar. Sin sorpresas.",
      },
      {
        title: "Validación antes de publicar",
        text: "Nada sale a producción sin que lo pruebes y lo apruebes primero.",
      },
    ],
  },
  contact: {
    description:
      "Si tenés un proyecto en mente, querés contratar algún servicio o simplemente querés ver si hay algo para hacer juntos, escribime.",
    emailSubline: "Respondo habitualmente en menos de 24 hs.",
    waButton: "Hablemos por WhatsApp",
    labels: {
      nombre: "Nombre",
      empresa: "Empresa / negocio",
      plan: "Plan / servicio de interés",
      mensaje: "Contame sobre tu negocio",
    },
    placeholders: {
      nombre: "Tu nombre",
      empresa: "Tu empresa o emprendimiento",
      mensaje: "Ej: tengo un emprendimiento o local y quiero mostrar mis productos y recibir consultas...",
    },
    options: ["Estándar", "Dinámica", "Premium", "A medida", "Otra consulta"],
    defaultOption: "Otra consulta",
    submit: "Enviar por WhatsApp",
    wa: {
      greeting: "Hola Guille! Soy {nombre}.",
      business: "Mi negocio: {empresa}.",
      plan: "Plan/Servicio de interés: {plan}.",
    },
    toast: {
      title: "¡Gracias! Te llevo a WhatsApp para enviar tu mensaje.",
      description: "Te voy a responder a la brevedad.",
    },
  },
  footer: {
    description: "Software a medida, desarrollo web y automatizaciones con IA para negocios que buscan escalar de verdad.",
    columns: [
      {
        title: "Navegación",
        links: [
          { name: "Inicio", href: "#" },
          { name: "Servicios", href: "#servicios" },
          { name: "Proyectos", href: "#proyectos" },
          { name: "Sobre mí", href: "#sobre-mi" },
          { name: "Xora", href: "#xora" },
        ],
      },
      {
        title: "Servicios",
        links: [
          { name: "Sistemas a medida", href: "#servicios" },
          { name: "Desarrollo web", href: "#servicios" },
          { name: "IA y automatización", href: "#servicios" },
          { name: "Contacto", href: "#contacto" },
        ],
      },
    ],
    conectemos: "Conectemos",
    available: "Disponible para proyectos",
  },
};

const en: typeof es = {
  metadata: {
    title: "Guille Trobiani — Software Developer",
    description:
      "I build custom systems and websites for businesses. From diagnosis to production, working directly with you.",
  },
  nav: {
    links: [
      { name: "Home", href: "#" },
      { name: "Services", href: "#servicios" },
      { name: "Work", href: "#proyectos" },
      { name: "Plans", href: "#planes" },
      { name: "About me", href: "#sobre-mi" },
      { name: "FAQ", href: "#preguntas" },
      { name: "Contact", href: "#contacto" },
    ],
    cta: "Let's talk",
    ctaSecondary: "View projects",
  },
  hero: {
    eyebrow: "// SOFTWARE DEVELOPER · FOUNDER OF XORA",
    badge: "AVAILABLE FOR PROJECTS",
    headline: {
      pre: "I build",
      highlight: "custom",
      mid: "systems and websites",
      post: "for businesses",
    },
    paragraph:
      "I build custom software to solve concrete business needs. I shape every project around your brand and your customers, and we work through it together from start to finish.",
    ctaPrimary: "Let's talk about your project",
    ctaSecondary: "View projects",
    cards: [
      { tag: "// TECHNOLOGY", title: "Modern Fullstack", stack: "Next.js 15 · TypeScript · Tailwind · Node" },
      { tag: "// AUTOMATION", title: "AI Agents & Flows", stack: "OpenAI · n8n · WhatsApp Business API" },
      { tag: "// DATABASE", title: "Scalability & Data", stack: "PostgreSQL · Supabase · Redis · Cloudflare" },
    ],
  },
  services: {
    eyebrow: "01 · SERVICES",
    title: "Software built for real problems.",
    description: "Tailored solutions for companies that want to move faster and without friction.",
    cardCta: "I want this service",
    items: [
      {
        number: "01",
        title: "Custom systems",
        description: "Software designed around the way each business actually works.",
        tags: ["Management", "Dashboards", "Integrations"],
      },
      {
        number: "02",
        title: "Web development",
        description: "Websites and web experiences for businesses, companies, and products.",
        tags: ["Landing pages", "Catalogs", "SEO"],
      },
      {
        number: "03",
        title: "AI & automation",
        description: "Task automation and tool integration to improve processes.",
        tags: ["AI Agents", "Workflows", "APIs"],
      },
    ],
  },
  trabajos: {
    eyebrow: "02 · WORK",
    title: "Real work, running in production.",
    description:
      "Systems and websites developed to solve concrete challenges for different businesses — live in production and generating real value today.",
    items: [
      {
        category: "MULTI-TENANT SAAS & DIGITAL CATALOGS",
        name: "Catalix",
        description:
          "Multi-tenant SaaS for digital catalogs with an admin panel, client-side WebP image compression, variant-based pricing, and WhatsApp order checkout.",
        tags: ["Next.js", "TypeScript", "Supabase", "WhatsApp API"],
        cta: "Visit catalix.app",
        plan: { label: "Dynamic Plan", premium: false },
      },
      {
        category: "MANAGEMENT & SCALABILITY TOOL",
        name: "Costo Repostero",
        description:
          "A specialized tool to calculate exact ingredient costs, production waste, and real profit margins for pastry and bakery businesses.",
        tags: ["TypeScript", "React", "Dynamic calculators", "PDF/Excel export"],
        cta: "Visit costorepostero.com",
        plan: { label: "Premium Plan", premium: true },
      },
      {
        category: "WEB DEVELOPMENT & DIGITAL CATALOG",
        name: "Mary a la Masa",
        description:
          "A high-conversion digital catalog with a fluid visual experience for an artisan bakery. Optimized for smartphones with direct WhatsApp order routing.",
        tags: ["Web Design", "Mobile First", "Local SEO", "Fast CDN"],
        cta: "Visit maryalamasa.com",
        plan: { label: "Dynamic Plan", premium: false },
      },
    ],
  },
  plans: {
    eyebrow: "PLANS",
    title: "Choose how you want to start",
    description:
      "Every plan includes custom design, a mobile version, and domain and hosting for the first year. If your business grows, we expand on what you already have.",
    items: [
      {
        name: "Standard",
        price: "US$ 349",
        period: "one-time payment",
        description: "So people find you and reach out",
        items: [
          "A clear one-page site that explains what you do and why to choose you",
          "Direct inquiries via WhatsApp and a contact form",
          "Ready for Google and for sharing on social media",
          "Domain and hosting for the first year",
        ],
        cta: "Start with Standard",
        waMessage: "Hi! I'm interested in the Standard plan for my business.",
        featured: false,
      },
      {
        name: "Dynamic",
        price: "US$ 749",
        period: "one-time payment",
        description: "To showcase your offer and keep it up to date",
        items: [
          "Everything in Standard",
          "A product or service catalog",
          "A simple panel to update photos and prices from your phone",
          "Up to 5 sections",
        ],
        cta: "Start with Dynamic",
        waMessage: "Hi! I'm interested in the Dynamic plan for my business.",
        featured: true,
      },
      {
        name: "Premium",
        price: "US$ 1.390",
        period: "one-time payment",
        description: "To sell and charge online",
        items: [
          "Everything in Dynamic",
          "Cart and checkout with Mercado Pago",
          "Stock, orders, and shipping in the same panel",
          "Coupons and automatic email alerts",
        ],
        cta: "Start with Premium",
        waMessage: "Hi! I'm interested in the Premium plan to sell and charge online.",
        featured: false,
      },
      {
        name: "Custom",
        price: "Custom quote",
        period: null,
        description: "For ideas that don't fit a plan",
        items: [
          "Apps and platforms with their own users",
          "Artificial intelligence applied to your business",
          "Integrations with your systems",
          "Optional monthly support",
        ],
        cta: "Tell me your idea",
        waMessage: "Hi! I have an idea that doesn't fit a plan and I'd like to tell you what I need.",
        featured: false,
      },
    ],
    impulso: {
      eyebrow: "// STARTER BOOST",
      title: "A boost for businesses just getting started",
      text: "If you're launching your venture and the budget isn't there yet, write to me. I offer special terms for new businesses, so you can start with a professional website from day one.",
      button: "Ask about the terms",
      waMessage: "Hi! I'm launching a venture and I'd like to ask about the special terms for new businesses.",
    },
    badge: "MOST POPULAR",
  },
  process: {
    eyebrow: "03 · PROCESS",
    title: "From problem to software.",
    description: "Direct work, closed scope, and delivered in weeks, not months.",
    phaseLabel: "PHASE",
    cta: "Let's start working together",
    steps: [
      { number: "01", title: "Understand", description: "Get to know the business, the problem, and what it really needs." },
      { number: "02", title: "Design", description: "Define the solution before starting to build." },
      { number: "03", title: "Build", description: "Develop and test the software." },
      { number: "04", title: "Launch", description: "Put the solution to work and keep improving it." },
    ],
  },
  about: {
    eyebrow: "// 04 · ABOUT ME",
    title: "I'm Guille.",
    subtitle: "Software developer and founder focused on solving real business problems.",
    location: "Salta, Argentina",
    role1: "Founder & Product Builder",
    role2: "Software Developer & Product Builder",
    tagline: "Committed to making your business generate more value",
    codeFocus: ["Software", "AI", "Web"],
    bullets: [
      [
        { text: "Founder of ", hl: false },
        { text: "Xora", hl: true },
        { text: ", a company dedicated to building custom systems, automations, and web infrastructure for businesses looking to scale.", hl: false },
      ],
      [
        { text: "I care about deeply understanding the problem before writing any code: ", hl: false },
        { text: "the best solution is usually the simplest, fastest, and most robust one.", hl: true },
      ],
      [
        { text: "Specialized in modern fullstack architectures (Next.js, Node, Python, TypeScript), complex API integrations, and AI agents applied to operational workflows.", hl: false },
      ],
      [
        { text: "I work directly with founders and product leaders. Transparent communication, clear timelines, and deliveries without unnecessary bureaucracy.", hl: false },
      ],
    ],
    linkedin: "Let's connect on LinkedIn",
  },
  xora: {
    eyebrow: "// COMPANY & PRODUCT BUILDER",
    title: "I'm also building Xora.",
    paragraph:
      "Xora is my software development company, focused on custom systems, web development, AI, and automation.",
    tags: ["● Custom Systems", "● Automation & Agents", "● High-Converting Websites"],
    cta: "Get to know Xora (xora.com.ar)",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    description: "What's worth knowing before we start.",
    items: [
      {
        q: "How do we start a project?",
        a: "Write to me on WhatsApp or through the form and we'll set up a free initial chat. From there you get a written proposal with scope, price, and timeline — before a single line of code is written.",
      },
      {
        q: "How long does a website or system take?",
        a: "As a guideline: a Standard website is delivered in 2 to 3 weeks and a Dynamic one in 4 to 6. Custom projects are split into milestones so you see real progress from week one.",
      },
      {
        q: "Do I own the domain and hosting?",
        a: "Yes. The first year is included in every plan and I handle it for you, but everything is registered in your name. After that you renew at real cost, with no lock-in.",
      },
      {
        q: "Can I update the content myself?",
        a: "In the Dynamic and Premium plans, yes: you get a simple panel to change photos, prices, and text from your phone — no code, no dependencies.",
      },
      {
        q: "What if I want to sell or take orders?",
        a: "You can start with a website and grow into a digital catalog with WhatsApp orders, an admin panel, and variant pricing. The system grows with your business — no rebuilding from scratch.",
      },
      {
        q: "How do payments work?",
        a: "Plans are paid 50% upfront and 50% on publishing. Custom projects follow a milestone plan, always in writing and before each stage.",
      },
      {
        q: "Who do I work with during the project?",
        a: "With me, directly. No middlemen and no layers of management: you talk to the same person who designs, builds, and ships your project.",
      },
    ],
    garantias: [
      {
        title: "Free initial chat",
        text: "Tell me your idea and I'll honestly tell you if it's for me — no strings attached.",
      },
      {
        title: "Clear scope from day one",
        text: "You know what's included, what's not, and what it costs before we start. No surprises.",
      },
      {
        title: "Validation before publishing",
        text: "Nothing goes live until you've tested it and approved it.",
      },
    ],
  },
  contact: {
    description:
      "If you have a project in mind, want to hire a service, or just want to see if there's something we could build together, write to me.",
    emailSubline: "I usually reply in less than 24 hours.",
    waButton: "Let's talk on WhatsApp",
    labels: {
      nombre: "Name",
      empresa: "Company / business",
      plan: "Plan / service of interest",
      mensaje: "Tell me about your business",
    },
    placeholders: {
      nombre: "Your name",
      empresa: "Your company or venture",
      mensaje: "E.g.: I have a store or business and want to showcase my products and receive inquiries...",
    },
    options: ["Standard", "Dynamic", "Premium", "Custom", "Other inquiry"],
    defaultOption: "Other inquiry",
    submit: "Send via WhatsApp",
    wa: {
      greeting: "Hi Guille! I'm {nombre}.",
      business: "My business: {empresa}.",
      plan: "Plan/Service of interest: {plan}.",
    },
    toast: {
      title: "Thanks! I'm taking you to WhatsApp to send your message.",
      description: "I'll get back to you shortly.",
    },
  },
  footer: {
    description: "Custom software, web development, and AI automations for businesses looking to truly scale.",
    columns: [
      {
        title: "Navigation",
        links: [
          { name: "Home", href: "#" },
          { name: "Services", href: "#servicios" },
          { name: "Work", href: "#proyectos" },
          { name: "About me", href: "#sobre-mi" },
          { name: "Xora", href: "#xora" },
        ],
      },
      {
        title: "Services",
        links: [
          { name: "Custom systems", href: "#servicios" },
          { name: "Web development", href: "#servicios" },
          { name: "AI & automation", href: "#servicios" },
          { name: "Contact", href: "#contacto" },
        ],
      },
    ],
    conectemos: "Let's connect",
    available: "Available for projects",
  },
};

export const translations: Record<Lang, typeof es> = { es, en };
