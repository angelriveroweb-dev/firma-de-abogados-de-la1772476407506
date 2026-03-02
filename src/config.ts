export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "f85edec4-d69d-4ce4-ab0b-80517bd94e58",
    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    // External Links
    bookingUrl: "tel:+529931487505",
    paymentLink: "#",
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Analytics Webhook Configuration
    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    // Dynamic Content (Architecture of Persuasion)
    dynamicContent: {
        city: "Villahermosa",
        localAnchor: "Tribunales de Villahermosa",
        stats: {
            casesWon: 850,
            experienceYears: 15,
            recoveredAmount: "10.5" // In millions
        },
        specialization: {
            title: "Penal", 
            pain: "Libertad en Juego",
            ego: "Defensa de Élite",
            hook: "Protección Inmediata"
        },
        roadmap: [
            { step: "01", title: "Diagnóstico", desc: "Análisis urgente de la situación legal y riesgos inmediatos." },
            { step: "02", title: "Estrategia", desc: "Diseño de defensa técnica para blindaje procesal." },
            { step: "03", title: "Resolución", desc: "Ejecución implacable en juicios orales y negociaciones." }
        ],
        pricing: {
            basic: "Consulta: Inversión inicial",
            comprehensive: "Defensa Penal: Según complejidad",
            retainer: "Iguala Jurídica: Protección 24/7"
        }
    },

    // Real Testimonials Data
    testimonials: [
        {
            name: "Janer Antonio De La Cruz",
            role: "Cliente Verificado",
            text: "Uno de los mejores abogados penalistas en Tabasco. Siempre trabajando con honestidad y actitud.",
            tags: ["Honestidad", "Penalista"]
        },
        {
            name: "JasonIsaac Barahona",
            role: "Caso de Éxito",
            text: "Me salvó la vida. Presentó las pruebas y evitó mi detención injusta. No sé qué sería de mí sin su ayuda.",
            tags: ["Libertad", "Pruebas"]
        },
        {
            name: "Deivi Geronimo",
            role: "Cliente Verificado",
            text: "Me acusaban de robo siendo inocente. Con su ayuda todo salió muy bien.",
            tags: ["Resultados", "Inocencia"]
        }
    ],

    // Demo User Data
    demoUser: {
        name: "Cliente Potencial",
        email: "cliente@demo.com",
        whatsapp: "+529931487505"
    },
};