"use client";

import { useState, useEffect } from "react";
import { useModal } from "../../context/ModalContext";

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: "Financiamiento" | "Casos de Éxito" | "Talleres" | "Anuncios" | "Comunidad";
  date: string; // YYYY-MM-DD
  readTime: string;
  imageUrl: string;
  author: string;
  featured?: boolean;
}

export default function NoticiasPage() {
  const { openModal } = useModal();

  // Estados de integración API futura
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoadingArticles, setIsLoadingArticles] = useState(true);

  // Filtros aplicados
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  // Lista de noticias ya filtradas
  const [filteredArticles, setFilteredArticles] = useState<NewsArticle[]>([]);

  // Estado del modal de lectura completa
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  // Simulación de respuesta de API para Futura Integración
  useEffect(() => {
    const timer = setTimeout(() => {
      const mockArticles: NewsArticle[] = [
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

      setArticles(mockArticles);
      setFilteredArticles(mockArticles);
      setIsLoadingArticles(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Filtrado en tiempo real con recuadro de búsqueda y pills de categoría
  useEffect(() => {
    let result = [...articles];

    // 1. Filtrar por Recuadro de Búsqueda
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (art) =>
          art.title.toLowerCase().includes(query) ||
          art.excerpt.toLowerCase().includes(query) ||
          art.content.toLowerCase().includes(query)
      );
    }

    // 2. Filtrar por Pills de Categoría
    if (selectedCategory !== "Todas") {
      result = result.filter((art) => art.category === selectedCategory);
    }

    setFilteredArticles(result);
  }, [searchQuery, selectedCategory, articles]);

  // Modal handlers
  const handleOpenArticle = (art: NewsArticle) => {
    setSelectedArticle(art);
    setIsModalOpen(true);
  };

  const categories: string[] = ["Todas", "Financiamiento", "Casos de Éxito", "Talleres", "Anuncios", "Comunidad"];

  return (
    <div className="py-10">
      {/* Encabezado Principal */}
      <section className="relative w-full rounded-3xl overflow-hidden shadow-2xl mb-8 bg-gradient-to-br from-sercotec-blue-dark via-sercotec-blue to-slate-900 text-white p-8 sm:p-12 border border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_0%,rgba(239,68,68,0.12),transparent)]"></div>
        <div className="relative max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block">
            Prensa y Actualidad
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none uppercase">
            Centro de Noticias Sercotec
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            Entérate de las últimas convocatorias a fondos concursables, casos de éxito inspiradores de emprendedores locales y novedades del ecosistema pyme.
          </p>
        </div>
      </section>

      {/* RECUADRO DE BÚSQUEDA */}
      <section className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm dark:bg-slate-900 dark:border-slate-850 mb-6">
        <div className="max-w-2xl mx-auto space-y-3">
          <label htmlFor="news-search" className="block text-xs font-black uppercase tracking-wider text-sercotec-blue dark:text-blue-400">
            Buscar Noticias o Anuncios
          </label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-slate-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              id="news-search"
              type="text"
              placeholder="Escribe palabras clave (ej: Capital Semilla, pastelería, mentoría...)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-10 py-3.5 text-sm font-semibold focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:bg-slate-900 transition-all text-slate-800 dark:text-slate-100"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 text-slate-400 hover:text-slate-650 dark:hover:text-white cursor-pointer focus:outline-none"
                aria-label="Limpiar búsqueda"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <p className="text-[11px] text-slate-400 italic">
            Búsqueda activa: filtra automáticamente títulos, copetes y contenido de los artículos.
          </p>
        </div>
      </section>

      {/* Pestañas de Categoría (Pills) */}
      <section className="flex flex-wrap gap-2 mb-8 items-center justify-center">
        {categories.map((cat, idx) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                isActive 
                  ? "bg-sercotec-blue text-white shadow-md scale-[1.02] dark:bg-slate-800" 
                  : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80 border border-slate-200/50 dark:border-slate-800"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </section>

      {/* Grilla de Noticias */}
      {isLoadingArticles ? (
        <div className="flex justify-center items-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sercotec-blue"></div>
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="text-center py-20 bg-white border border-slate-200/50 rounded-2xl dark:bg-slate-900 dark:border-slate-850">
          <svg className="mx-auto h-12 w-12 text-slate-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 4a2 2 0 00-2-2m2 2a2 2 0 11-4 0 2 2 0 014 0zM12 11h4m-4 4h2" />
          </svg>
          <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">No se encontraron artículos</h3>
          <p className="text-sm text-slate-500">Prueba escribiendo otra palabra clave o seleccionando una categoría diferente.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((art) => {
            const isFallback = art.imageUrl === "FALLBACK_LOGO";

            return (
              <div
                key={art.id}
                onClick={() => handleOpenArticle(art)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-slate-200/60 shadow-md hover:border-slate-350 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-350 dark:bg-slate-900 dark:border-slate-850 dark:hover:border-slate-800 cursor-pointer"
              >
                <div>
                  {/* Contenedor de la Imagen */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
                    {isFallback ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
                        <svg viewBox="0 0 100 100" className="h-16 w-16 text-sercotec-blue opacity-95" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path 
                            d="M 42,15 C 22,15 6,30 6,50 C 6,62 11,72 18,80 L 10,95 L 29,90 C 33,92 37,93 42,93 C 62,93 78,78 78,50 C 78,30 62,15 42,15 Z" 
                            fill="#0f4c81" 
                          />
                          <path 
                            d="M 58,28 C 45,28 35,38 35,51 C 35,59 39,65 44,70 L 39,80 L 51,77 C 53,78 56,78 58,78 C 71,78 81,68 81,51 C 81,38 71,28 58,28 Z" 
                            fill="#ef4444" 
                          />
                        </svg>
                      </div>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={art.imageUrl}
                        alt={art.title}
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                      />
                    )}

                    {/* Pill de Categoría */}
                    <span className="absolute top-4 left-4 bg-sercotec-blue text-white px-2.5 py-1 rounded-lg text-[10px] font-extrabold tracking-wider shadow-md dark:bg-slate-800">
                      {art.category}
                    </span>
                  </div>

                  {/* Cuerpo */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500 font-semibold">
                      <span>{new Date(art.date).toLocaleDateString("es-ES", { year: "numeric", month: "short", day: "numeric" })}</span>
                      <span>•</span>
                      <span>{art.readTime}</span>
                    </div>

                    <h3 className="text-lg font-black text-slate-950 dark:text-white line-clamp-2 leading-snug group-hover:text-sercotec-blue dark:group-hover:text-blue-400 transition-colors">
                      {art.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-350 line-clamp-3 leading-relaxed font-medium">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                {/* Pie de la tarjeta */}
                <div className="px-6 pb-6 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-400 truncate max-w-[150px]">Por: {art.author}</span>
                  <span className="font-extrabold text-sercotec-blue dark:text-blue-400 group-hover:underline flex items-center gap-1 shrink-0 font-sans">
                    <span>Leer Más</span>
                    <span>→</span>
                  </span>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Modal de lectura completa del artículo */}
      {isModalOpen && selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200 max-h-[85vh] overflow-y-auto">

            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800 rounded-full dark:hover:bg-slate-800 dark:hover:text-white transition-all focus:outline-none"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="space-y-6">
              <span className="inline-flex bg-sercotec-blue text-white px-2.5 py-1 rounded-lg text-[10px] font-extrabold tracking-wider dark:bg-slate-800">
                {selectedArticle.category}
              </span>

              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white leading-tight">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center gap-3 text-xs text-slate-400 dark:text-slate-500 font-semibold">
                <span>{new Date(selectedArticle.date).toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
                <span>•</span>
                <span>Por: {selectedArticle.author}</span>
              </div>

              {selectedArticle.imageUrl !== "FALLBACK_LOGO" && (
                <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 border border-slate-200/50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={selectedArticle.imageUrl}
                    alt={selectedArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="text-sm sm:text-base text-slate-700 dark:text-slate-350 leading-relaxed space-y-4 whitespace-pre-line font-medium">
                {selectedArticle.content}
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl bg-sercotec-blue px-6 py-3 text-sm font-bold text-white hover:bg-sercotec-blue-dark active:scale-[0.98] transition-all cursor-pointer font-sans"
                >
                  Cerrar Artículo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
