// src/config/site.config.ts
export const site = {
    // Datos personales
    professional: {
      fullName: "María Pérez Gómez",
      title: "Contadora Pública",
      tarjetaJCC: "T.P. 123456-T",
      yearsOfExperience: 18,
      photoMain: "/images/profile-main.jpg",
      photoOffice: "/images/office.jpg",
      location: {
        city: "Rionegro",
        department: "Antioquia",
        addressLine: "Calle 49 # 50-12, Oficina 304",
        googleMapsEmbed: "https://www.google.com/maps/embed?...",
        coordinates: { lat: 6.155, lng: -75.374 },
      },
    },
  
    // Contacto
    contact: {
      whatsapp: "573001234567",
      whatsappMessage: "Hola, vengo de la web y quiero una consulta tributaria",
      email: "maria@contadora.co",
      phone: "+57 300 123 4567",
      workingHours: "Lunes a viernes 8:00 a.m. - 6:00 p.m.",
    },
  
    // Marca / tema
    branding: {
      logoUrl: "/images/logo.svg",
      primaryColor: "#1B3A5B",     // azul corporativo serio
      secondaryColor: "#C9A86A",   // dorado discreto
      accentColor: "#2E7D5F",      // verde DIAN
      fontHeading: "'Fraunces', serif",
      fontBody: "'Inter', sans-serif",
    },
  
    // SEO
    seo: {
      siteName: "María Pérez | Contadora Pública en Rionegro",
      metaTitle: "Contadora Pública en Rionegro, Antioquia | María Pérez",
      metaDescription: "Asesoría contable y tributaria para pymes en el Oriente Antioqueño. 18 años de experiencia, T.P. 123456-T.",
      keywords: ["contador rionegro", "asesor tributario antioquia", "contadora pymes oriente antioqueño"],
      ogImage: "/images/og.jpg",
      googleSearchConsoleVerification: "...",
      canonical: "https://mariaperez.co",
    },
  
    // Servicios (lo que cambia entre contadores)
    services: [
      { slug: "tributario",    title: "Asesoría Tributaria",      icon: "tax",      summary: "..." },
      { slug: "contable",      title: "Contabilidad para Pymes",   icon: "book",     summary: "..." },
      { slug: "niif",          title: "Implementación NIIF",        icon: "globe",    summary: "..." },
      { slug: "nomina",        title: "Liquidación de Nómina",      icon: "people",   summary: "..." },
      { slug: "renta",         title: "Declaración de Renta",       icon: "receipt",  summary: "..." },
    ],
  
    // Sectores que atiende
    sectors: ["Comercio", "Restaurantes y turismo", "Construcción", "Servicios profesionales", "Personas naturales"],
  
    // Reseñas Google embebidas
    googlePlaceId: "...",
  };