"use client";

import { useState, useEffect, useRef } from "react";
import { useModal } from "../../context/ModalContext";

interface WorkshopEvent {
  id: number;
  title: string;
  objective: string;
  location: string;
  date: string; // YYYY-MM-DD
  time: string;
  modality: "ONLINE" | "PRESENCIAL";
  region: string;
  center: string;
  category: string;
  speakers: string[];
  instagramUrl?: string;
  imagePoster: string;
  availableSeats: number;
}

export default function AgendaPage() {
  const { openModal } = useModal();

  // Estados de carga e integración API futura
  const [events, setEvents] = useState<WorkshopEvent[]>([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);

  // Estados para filtros seleccionables
  const [regionsList, setRegionsList] = useState<string[]>([]);
  const [centersList, setCentersList] = useState<string[]>([]);
  const [categoriesList, setCategoriesList] = useState<string[]>([]);

  // Filtros aplicados
  const [selectedRegion, setSelectedRegion] = useState("Todas");
  const [selectedCenter, setSelectedCenter] = useState("Todos");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  // Filtro activo de la barra de pestañas deslizables
  const [selectedTabDate, setSelectedTabDate] = useState("TODOS");

  // Lista de eventos ya filtrados
  const [filteredEvents, setFilteredEvents] = useState<WorkshopEvent[]>([]);

  // Referencias para carrusel horizontal de fechas
  const dateTabsContainerRef = useRef<HTMLDivElement | null>(null);

  // Fechas de la pestaña (Del 25 al 31 de Mayo, como en la captura del usuario)
  const tabDates = [
    { label: "TODOS LOS EVENTOS", value: "TODOS" },
    { label: "24 MAYO", value: "2026-05-24" },
    { label: "25 MAYO", value: "2026-05-25" },
    { label: "26 MAYO", value: "2026-05-26" },
    { label: "27 MAYO", value: "2026-05-27" },
    { label: "28 MAYO", value: "2026-05-28" },
    { label: "29 MAYO", value: "2026-05-29" },
    { label: "30 MAYO", value: "2026-05-30" },
    { label: "31 MAYO", value: "2026-05-31" }
  ];

  // Simulación de respuesta de API para Futura Integración
  useEffect(() => {
    // Simulación de carga (Delay de 500ms)
    const timer = setTimeout(() => {
      const mockEvents: WorkshopEvent[] = [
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

      setEvents(mockEvents);
      setFilteredEvents(mockEvents);

      // Cargar listas únicas de filtros
      const uniqueRegions = ["Todas", ...Array.from(new Set(mockEvents.map(e => e.region)))];
      const uniqueCenters = ["Todos", ...Array.from(new Set(mockEvents.map(e => e.center)))];
      const uniqueCategories = ["Todas", ...Array.from(new Set(mockEvents.map(e => e.category)))];

      setRegionsList(uniqueRegions);
      setCentersList(uniqueCenters);
      setCategoriesList(uniqueCategories);

      setIsLoadingEvents(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Función principal para buscar y aplicar filtros
  const handleSearch = () => {
    let result = [...events];

    // 1. Filtrar por Región
    if (selectedRegion !== "Todas") {
      result = result.filter(e => e.region === selectedRegion);
    }

    // 2. Filtrar por Centro
    if (selectedCenter !== "Todos") {
      result = result.filter(e => e.center === selectedCenter);
    }

    // 3. Filtrar por Fecha del DatePicker
    if (selectedDate) {
      result = result.filter(e => e.date === selectedDate);
      setSelectedTabDate("TODOS"); // Desactivar pestaña deslizante al buscar fecha específica
    }

    // 4. Filtrar por Categoría
    if (selectedCategory !== "Todas") {
      result = result.filter(e => e.category === selectedCategory);
    }

    setFilteredEvents(result);
  };

  // Función para limpiar filtros
  const handleClearFilters = () => {
    setSelectedRegion("Todas");
    setSelectedCenter("Todos");
    setSelectedDate("");
    setSelectedCategory("Todas");
    setSelectedTabDate("TODOS");
    setFilteredEvents(events);
  };

  // Filtrar mediante las pestañas de fecha superior
  const handleTabClick = (dateValue: string) => {
    setSelectedTabDate(dateValue);
    setSelectedDate(""); // Limpiar datepicker para evitar conflicto

    let result = [...events];

    // Aplicar los filtros dropdown actuales además de la pestaña de fecha
    if (selectedRegion !== "Todas") {
      result = result.filter(e => e.region === selectedRegion);
    }
    if (selectedCenter !== "Todos") {
      result = result.filter(e => e.center === selectedCenter);
    }
    if (selectedCategory !== "Todas") {
      result = result.filter(e => e.category === selectedCategory);
    }

    if (dateValue !== "TODOS") {
      result = result.filter(e => e.date === dateValue);
    }

    setFilteredEvents(result);
  };

  // Desplazar pestañas horizontales
  const scrollTabs = (direction: "left" | "right") => {
    if (dateTabsContainerRef.current) {
      const scrollAmount = 200;
      dateTabsContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const handleOpenRegisterModal = (workshop: WorkshopEvent) => {
    openModal({
      workshopId: workshop.id,
      message: `Hola, me gustaría inscribirme en el taller gratuito: "${workshop.title}" programado para el día ${workshop.date} a las ${workshop.time}.`
    });
  };

  return (
    <div className="py-10">
      {/* Banner o Encabezado Premium */}
      <section className="relative w-full rounded-3xl overflow-hidden shadow-2xl mb-8 bg-gradient-to-br from-sercotec-blue-dark via-sercotec-blue to-slate-900 text-white p-8 sm:p-12 border border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_0%,rgba(239,68,68,0.12),transparent)]"></div>
        <div className="relative max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block">
            Capacitación Gratuita
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none uppercase">
            Agenda de Talleres y Eventos
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-medium">
            Busca y participa en nuestros cursos interactivos liderados por relatores expertos. Aprende finanzas, digitalización, e-commerce y marketing de forma 100% gratuita.
          </p>
        </div>
      </section>

      {/* Sección de Filtros Multicriterio */}
      <section className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm dark:bg-slate-900 dark:border-slate-850 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-end">
          
          {/* Filtro Región */}
          <div>
            <label htmlFor="filter-region" className="block text-[11px] font-bold text-white bg-amber-500 inline-block px-2.5 py-1 rounded-t-lg tracking-wider uppercase">
              Por región
            </label>
            <select
              id="filter-region"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full rounded-b-xl rounded-tr-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold focus:border-sercotec-blue focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            >
              {regionsList.map((region, idx) => (
                <option key={idx} value={region}>{region}</option>
              ))}
            </select>
          </div>

          {/* Filtro Centro */}
          <div>
            <label htmlFor="filter-center" className="block text-[11px] font-bold text-white bg-amber-500 inline-block px-2.5 py-1 rounded-t-lg tracking-wider uppercase">
              Por Centro
            </label>
            <select
              id="filter-center"
              value={selectedCenter}
              onChange={(e) => setSelectedCenter(e.target.value)}
              className="w-full rounded-b-xl rounded-tr-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold focus:border-sercotec-blue focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            >
              {centersList.map((center, idx) => (
                <option key={idx} value={center}>{center}</option>
              ))}
            </select>
          </div>

          {/* Filtro Fecha */}
          <div>
            <label htmlFor="filter-date" className="block text-[11px] font-bold text-white bg-amber-500 inline-block px-2.5 py-1 rounded-t-lg tracking-wider uppercase">
              Por fecha
            </label>
            <input
              type="date"
              id="filter-date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full rounded-b-xl rounded-tr-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold focus:border-sercotec-blue focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          {/* Filtro Categoría */}
          <div>
            <label htmlFor="filter-category" className="block text-[11px] font-bold text-white bg-amber-500 inline-block px-2.5 py-1 rounded-t-lg tracking-wider uppercase">
              Por categoría
            </label>
            <select
              id="filter-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-b-xl rounded-tr-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold focus:border-sercotec-blue focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            >
              {categoriesList.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

        </div>

        {/* Botones de acción de búsqueda */}
        <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60">
          <button
            onClick={handleSearch}
            className="px-6 py-2.5 rounded-xl bg-teal-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-sm hover:bg-teal-600 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer font-sans"
          >
            Buscar
          </button>
          <button
            onClick={handleClearFilters}
            className="px-6 py-2.5 rounded-xl bg-slate-200 text-slate-700 font-extrabold text-xs uppercase tracking-wider hover:bg-slate-350 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer font-sans"
          >
            Limpiar
          </button>
        </div>
      </section>

      {/* Barra deslizadora de Fechas del Calendario */}
      <section className="relative bg-sercotec-blue dark:bg-slate-900 rounded-xl py-3 px-4 shadow-md mb-8 flex items-center gap-3 overflow-hidden select-none">
        
        {/* Flecha Izquierda */}
        <button
          onClick={() => scrollTabs("left")}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20 text-white hover:bg-white/35 transition-colors cursor-pointer font-bold focus:outline-none"
          aria-label="Desplazar fechas a la izquierda"
        >
          &lt;
        </button>

        {/* Contenedor de las pestañas */}
        <div
          ref={dateTabsContainerRef}
          className="flex gap-2.5 overflow-x-auto scrollbar-hide w-full py-1 text-center items-center"
          style={{ scrollbarWidth: "none" }}
        >
          {tabDates.map((tab, idx) => {
            const isActive = selectedTabDate === tab.value;
            return (
              <button
                key={idx}
                onClick={() => handleTabClick(tab.value)}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                  isActive 
                    ? "bg-white text-sercotec-blue shadow-md dark:bg-slate-800 dark:text-white scale-[1.03]" 
                    : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Flecha Derecha */}
        <button
          onClick={() => scrollTabs("right")}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20 text-white hover:bg-white/35 transition-colors cursor-pointer font-bold focus:outline-none"
          aria-label="Desplazar fechas a la derecha"
        >
          &gt;
        </button>

      </section>

      {/* Grilla de Afiches de Talleres y Eventos */}
      {isLoadingEvents ? (
        <div className="flex justify-center items-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sercotec-blue"></div>
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-20 bg-white border border-slate-200/50 rounded-2xl dark:bg-slate-900 dark:border-slate-850">
          <svg className="mx-auto h-12 w-12 text-slate-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">No se encontraron talleres</h3>
          <p className="text-sm text-slate-500 font-medium">Prueba ajustando los filtros de región, fecha o categoría para encontrar otras opciones.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredEvents.map((workshop) => {
            const isFallback = workshop.imagePoster === "FALLBACK_LOGO";

            return (
              <div
                key={workshop.id}
                onClick={() => handleOpenRegisterModal(workshop)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-white border border-slate-200/60 shadow-md hover:border-slate-350 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-350 dark:bg-slate-900 dark:border-slate-850 dark:hover:border-slate-800 cursor-pointer"
              >
                
                {/* Contenedor del Afiche (Poster) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100 dark:bg-slate-950 border-b border-slate-100 dark:border-slate-850 flex items-center justify-center">
                  
                  {isFallback ? (
                    // Afiche Placeholder Corporativo
                    <div className="relative w-full h-full flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
                      <svg viewBox="0 0 100 100" className="h-28 w-28 text-sercotec-blue opacity-90 animate-pulse" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path 
                          d="M 42,15 C 22,15 6,30 6,50 C 6,62 11,72 18,80 L 10,95 L 29,90 C 33,92 37,93 42,93 C 62,93 78,78 78,50 C 78,30 62,15 42,15 Z" 
                          fill="#0f4c81" 
                        />
                        <path 
                          d="M 58,28 C 45,28 35,38 35,51 C 35,59 39,65 44,70 L 39,80 L 51,77 C 53,78 56,78 58,78 C 71,78 81,68 81,51 C 81,38 71,28 58,28 Z" 
                          fill="#ef4444" 
                        />
                      </svg>
                      
                      <div className="flex flex-col text-center mt-4 leading-none">
                        <span className="text-[11px] font-black text-slate-800 dark:text-slate-100 tracking-tight">CENTROS DE NEGOCIOS</span>
                        <span className="text-[12px] font-extrabold text-sercotec-red mt-1">SERCOTEC</span>
                      </div>
                    </div>
                  ) : (
                    // Afiche real del Taller
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={workshop.imagePoster}
                      alt={`Afiche de taller: ${workshop.title}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}

                  {/* Badge de Modalidad */}
                  <span className={`absolute top-4 left-4 inline-flex items-center rounded-lg px-2.5 py-1 text-[10px] font-bold tracking-wider ${
                    workshop.modality === "ONLINE" 
                      ? "bg-emerald-500 text-white shadow-sm" 
                      : "bg-sercotec-blue text-white shadow-sm"
                  }`}>
                    {workshop.modality}
                  </span>

                  {/* Badge de Cupos */}
                  <span className="absolute top-4 right-4 bg-slate-900/75 backdrop-blur-sm text-white px-2 py-0.5 rounded text-[9px] font-semibold tracking-wider">
                    {workshop.availableSeats} cupos libres
                  </span>

                  {/* Metadata inferior superpuesta en Hover */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-900/90 to-transparent p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] uppercase tracking-widest text-sercotec-red font-bold">{workshop.category}</span>
                    <p className="text-xs mt-1 text-slate-200 line-clamp-2">{workshop.objective}</p>
                  </div>

                </div>

                {/* Cuerpo de información general de la tarjeta */}
                <div className="p-5 space-y-3.5">
                  <h4 className="text-sm font-black text-slate-950 dark:text-white line-clamp-2 leading-tight group-hover:text-sercotec-blue dark:group-hover:text-blue-400 transition-colors">
                    {workshop.title}
                  </h4>

                  <div className="space-y-1.5 text-xs text-slate-550 dark:text-slate-400 font-medium">
                    
                    <div className="flex gap-2 items-center">
                      <svg className="h-4 w-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>{new Date(workshop.date).toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric" })}</span>
                    </div>

                    <div className="flex gap-2 items-center">
                      <svg className="h-4 w-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{workshop.time}</span>
                    </div>

                    <div className="flex gap-2 items-start">
                      <svg className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      <span className="line-clamp-1">{workshop.location}</span>
                    </div>

                  </div>
                </div>

                {/* Relatores y Botón de Inscripción */}
                <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
                  <div className="leading-tight">
                    <span className="block text-[9px] uppercase font-bold text-slate-400">Relatores</span>
                    <span className="block text-xs font-semibold text-slate-700 dark:text-slate-350 truncate max-w-[120px]">
                      {workshop.speakers.join(", ")}
                    </span>
                  </div>

                  <button
                    className="rounded-lg bg-sercotec-blue px-3.5 py-2 text-xs font-bold text-white hover:bg-sercotec-blue-dark transition-all cursor-pointer shrink-0 font-sans"
                  >
                    Inscribirse
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
