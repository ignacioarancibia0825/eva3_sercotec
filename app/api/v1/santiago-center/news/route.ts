import { NextResponse } from "next/server";

export async function GET() {
  const news = [
    {
      id: 1,
      title: "Sercotec abre postulaciones al fondo Capital Semilla Emprende 2026",
      excerpt: "Un subsidio no reembolsable de hasta $3.5 millones para formalizar y poner en marcha nuevos negocios en la Región Metropolitana.",
      content: "Sercotec ha iniciado formalmente el proceso de postulación para el programa Capital Semilla Emprende 2026. Este fondo concursable busca apoyar a emprendedores y emprendedoras que tengan una idea de negocio y requieran financiamiento inicial para formalizarse ante el Servicio de Impuestos Internos (SII) y comenzar su operación comercial.\n\nEl programa ofrece un subsidio de hasta $3.500.000 para financiar asistencia técnica, capacitaciones, marketing, infraestructura y capital de trabajo. Los postulantes seleccionados deben realizar un cofinanciamiento del 3% del valor del subsidio y participar activamente en el diagnóstico de los Centros de Desarrollo de Negocios para garantizar el éxito a largo plazo.",
      category: "Financiamiento",
      date: "2026-05-28",
      readTime: "Lectura: 4 min",
      imageUrl: "/noticia_semilla.png",
      author: "Equipo de Financiamiento Sercotec",
      featured: true
    },
    {
      id: 2,
      title: "Caso de Éxito: Cómo la pastelería 'Dulce Tentación' digitalizó sus ventas",
      excerpt: "Con asesoría técnica individual y talleres prácticos del Centro Santiago, este negocio familiar aumentó sus canales digitales y elevó sus ventas un 45%.",
      content: "María José y su madre fundaron 'Dulce Tentación' en Providencia como un pequeño taller de repostería artesanal. Tras verse enfrentadas a la necesidad de modernizarse, acudieron al Centro de Desarrollo de Negocios Sercotec Santiago.\n\nA través del acompañamiento de un asesor mentor dedicado, implementaron una pasarela de pagos automatizada, diseñaron un catálogo e-commerce e incorporaron herramientas de marketing digital. Hoy en día, el 60% de sus pedidos ingresa directamente por canales virtuales, permitiéndoles contratar a dos nuevos pasteleros y expandir sus despachos en toda la Región Metropolitana.",
      category: "Casos de Éxito",
      date: "2026-05-24",
      readTime: "Lectura: 3 min",
      imageUrl: "/noticia_pasteleria.png",
      author: "Prensa Centro Santiago",
      featured: false
    },
    {
      id: 3,
      title: "Centro de Desarrollo de Negocios Santiago celebra 10 años de trayectoria",
      excerpt: "Con más de 3.200 empresas atendidas de forma directa y $22.450 millones en aumento de ventas generado, el centro conmemora una década de impacto local.",
      content: "En una emotiva ceremonia que contó con la participación de autoridades locales, municipales y representantes del ecosistema emprendedor, el Centro de Desarrollo de Negocios Sercotec Santiago celebró su décimo aniversario.\n\nDurante estos 10 años de funcionamiento presencial ininterrumpido en Manuel Rodríguez Sur 749, el equipo de asesores expertos ha brindado consultorías gratuitas a miles de mipymes y cooperativas de Santiago y Providencia. Los resultados consolidados demuestran el éxito del modelo: 1.834 nuevos empleos directos y más de $4.752 millones en financiamiento privado apalancado para fortalecer la sostenibilidad comercial local.",
      category: "Anuncios",
      date: "2026-05-20",
      readTime: "Lectura: 5 min",
      imageUrl: "/noticia_aniversario.png",
      author: "Comunicaciones Sercotec",
      featured: false
    },
    {
      id: 4,
      title: "Abren cupos para Programa de Mentoría Avanzada en E-commerce",
      excerpt: "Talleres prácticos intensivos orientados a la profesionalización y escalamiento digital de comercios locales formalizados. Inscripción gratuita.",
      content: "Para acelerar la reactivación económica, el Centro Santiago ha lanzado su nuevo ciclo de Mentoría Avanzada para E-commerce. El programa contempla 6 sesiones grupales de asistencia técnica focalizada y talleres prácticos en áreas de logística, medios de pago integrados y optimización de pauta digital en redes sociales. Las plazas son limitadas a 25 empresas de Santiago y Providencia para garantizar atención personalizada.",
      category: "Talleres",
      date: "2026-05-18",
      readTime: "Lectura: 2 min",
      imageUrl: "/taller_ecommerce.png",
      author: "Área de Capacitaciones",
      featured: false
    },
    {
      id: 5,
      title: "Encuentro de Cooperativas y Economía Social en Santiago Centro",
      excerpt: "Un espacio de vinculación y Quíntuple Hélice para fomentar el cooperativismo y la asociatividad productiva territorial.",
      content: "Con el propósito de consolidar redes de economía social, el centro principal organizó el Primer Encuentro Intercomunal de Cooperativas. En la instancia participaron más de 12 cooperativas de confección textil, alimentos y servicios profesionales de la Región Metropolitana, abriendo oportunidades a encadenamientos productivos y participación en ferias locales subvencionadas.",
      category: "Comunidad",
      date: "2026-05-15",
      readTime: "Lectura: 3 min",
      imageUrl: "FALLBACK_LOGO",
      author: "Coordinación Territorial",
      featured: false
    }
  ];

  return NextResponse.json(news);
}
