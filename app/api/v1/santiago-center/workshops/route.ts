import { NextResponse } from "next/server";

export async function GET() {
  const workshops = [
    {
      id: 4,
      title: "Planificación Estratégica para Microempresas",
      objective: "Construir una visión y hoja de ruta comercial clara a 12 meses para optimizar los procesos de toma de decisiones.",
      location: "Centro Copiapó",
      date: "2026-05-24",
      time: "09:00 hrs",
      modality: "PRESENCIAL",
      region: "Región de Atacama",
      center: "Centro Copiapó",
      category: "Gestión",
      speakers: ["Mauricio Vargas"],
      imagePoster: "FALLBACK_LOGO",
      availableSeats: 15
    },
    {
      id: 1,
      title: "Taller: De Emprendedor a Dueño: Los beneficios de la autocontratación",
      objective: "Aprender los aspectos legales, tributarios y previsionales para autocontratarse de manera legal y eficiente en su propia pyme.",
      location: "Centro de Desarrollo de Negocios Santiago Principal",
      date: "2026-05-25",
      time: "10:00 - 11:30 AM",
      modality: "ONLINE",
      region: "Región Metropolitana",
      center: "Centro Santiago Principal",
      category: "Legal & Tributario",
      speakers: ["José Tomás Correa", "Sergio Valencia"],
      instagramUrl: "https://www.instagram.com/sercotec_cl/",
      imagePoster: "/taller_autocontratacion.png",
      availableSeats: 45
    },
    {
      id: 2,
      title: "¿Cuánto Cobrar? Deja de perder dinero por precios mal calculados",
      objective: "Descubrir metodologías y fórmulas precisas para fijar el precio óptimo de sus productos o servicios sin reducir su margen de ganancia.",
      location: "Centro de Desarrollo de Negocios Valparaíso",
      date: "2026-05-25",
      time: "10:00 AM",
      modality: "ONLINE",
      region: "Región de Valparaíso",
      center: "Centro Valparaíso",
      category: "Finanzas",
      speakers: ["Francisco Javier", "Helena Sotomayor"],
      instagramUrl: "https://www.instagram.com/sercotec_cl/",
      imagePoster: "/taller_precios.png",
      availableSeats: 30
    },
    {
      id: 5,
      title: "Marketing en Redes Sociales para Emprendedores",
      objective: "Diseñar un calendario de contenidos en Instagram y Facebook que atraiga clientes potenciales y aumente el engagement local.",
      location: "Centro Santiago Principal",
      date: "2026-05-26",
      time: "11:00 - 12:30 hrs",
      modality: "ONLINE",
      region: "Región Metropolitana",
      center: "Centro Santiago Principal",
      category: "Marketing",
      speakers: ["Tania Avillo"],
      imagePoster: "FALLBACK_LOGO",
      availableSeats: 50
    },
    {
      id: 3,
      title: "E-commerce y Canales de Venta Digitales",
      objective: "Diseñar e implementar una tienda virtual exitosa en Shopify o WooCommerce y conectarla de manera efectiva con pasarelas de pago.",
      location: "Centro Satélite Providencia",
      date: "2026-05-27",
      time: "15:00 - 16:30 hrs",
      modality: "ONLINE",
      region: "Región Metropolitana",
      center: "Centro Satélite Providencia",
      category: "Digitalización",
      speakers: ["Andrea Muñoz", "Carlos Valdés"],
      instagramUrl: "https://www.instagram.com/sercotec_cl/",
      imagePoster: "/taller_ecommerce.png",
      availableSeats: 25
    },
    {
      id: 6,
      title: "Contabilidad Básica e Impuestos Mensuales F29",
      objective: "Aprender a declarar el IVA y comprender los conceptos tributarios obligatorios mensuales sin depender de terceros.",
      location: "Centro Santiago Principal",
      date: "2026-05-28",
      time: "10:00 hrs",
      modality: "ONLINE",
      region: "Región Metropolitana",
      center: "Centro Santiago Principal",
      category: "Finanzas",
      speakers: ["Christian Gacitúa"],
      imagePoster: "FALLBACK_LOGO",
      availableSeats: 20
    }
  ];

  return NextResponse.json(workshops);
}
