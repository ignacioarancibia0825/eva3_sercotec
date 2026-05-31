"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useModal } from "../context/ModalContext";

interface Staff {
  jefe_centro?: string;
  asistente_ejecutiva?: string;
  asesor_responsable?: string;
}

interface Office {
  id: string;
  type: "principal" | "satellite" | "mobile";
  name: string;
  address: string;
  phone?: string;
  email?: string;
  schedule: string;
  staff?: Staff;
  handler_advisor?: string;
}

interface Workshop {
  id: number;
  title: string;
  objective: string;
  location: string;
  date: string;
}

interface Service {
  id: string;
  title: string;
  description: string;
  category: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export default function Home() {
  const { openModal } = useModal();

  // Variables de estado
  const [offices, setOffices] = useState<{
    principal_center?: Office;
    satellite_centers: Office[];
    mobile_points: Office[];
  } | null>(null);

  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [activeFilter, setActiveFilter] = useState<"all" | "principal" | "satellite" | "mobile">("all");

  const [isLoadingOffices, setIsLoadingOffices] = useState(true);
  const [isLoadingWorkshops, setIsLoadingWorkshops] = useState(true);
  const [isLoadingServices, setIsLoadingServices] = useState(true);
  
  // Estado del envío del formulario
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    comuna: "Santiago",
    workshop_id: "",
    service_id: "", // Para seleccionar servicios
    message: "",
    business_status: "idea", // 'idea' | 'informal' | 'formalizado'
    website: "", // Campo invisible HoneyPot anti-spam
  });

  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Logo: se usa icono SVG ya que el archivo original tiene caracteres especiales
  // Para usar un logo personalizado, colocarlo en /public/logo-sercotec.png
  const [useFallbackLogo] = useState(true);

  // Estado del carrusel de testimonios
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Camila Silva",
      role: "Fundadora",
      company: "Cafetería Rendebú",
      content: "La asesoría del Centro de Negocios Santiago y el apoyo constante de sus asesores fueron determinantes para digitalizar nuestros cobros. Logramos aumentar nuestras ventas en un 35% en solo seis meses.",
      avatar: "C"
    },
    {
      id: 2,
      name: "Ignacio Beltrán",
      role: "Gerente General",
      company: "Cooperativa Textil Santiago",
      content: "Los talleres prácticos de marketing fotográfico fueron clave para poder lanzar nuestro catálogo e-commerce. Un acompañamiento gratuito de nivel experto y con mucha empatía hacia las pymes.",
      avatar: "I"
    },
    {
      id: 3,
      name: "María José Paz",
      role: "Creadora",
      company: "Joyas Del Sol",
      content: "Contar con un asesor mentor dedicado nos permitió formalizar nuestra empresa en el SII sin cometer errores costosos, además de postular a fondos de financiamiento con una carpeta de negocio sólida.",
      avatar: "M"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const carouselInterval = useRef<NodeJS.Timeout | null>(null);
  const carouselContainerRef = useRef<HTMLDivElement | null>(null);

  // Obtener oficinas, talleres y servicios
  useEffect(() => {
    async function fetchData() {
      // Obtener oficinas
      try {
        const officesRes = await fetch("/api/v1/santiago-center/offices");
        if (officesRes.ok) {
          const data = await officesRes.json();
          const normalizedPrincipal = data.principal_center ? {
            ...data.principal_center,
            id: "principal-1",
            type: "principal" as const
          } : undefined;

          const normalizedSatellites = (data.satellite_centers || []).map((c: any, i: number) => ({
            ...c,
            id: `satellite-${i}`,
            type: "satellite" as const
          }));

          const normalizedMobiles = (data.mobile_points || []).map((c: any, i: number) => ({
            ...c,
            id: `mobile-${i}`,
            type: "mobile" as const
          }));

          setOffices({
            principal_center: normalizedPrincipal,
            satellite_centers: normalizedSatellites,
            mobile_points: normalizedMobiles
          });
        }
      } catch {
        console.error("Error fetching offices");
      } finally {
        setIsLoadingOffices(false);
      }

      // Obtener talleres
      try {
        const workshopsRes = await fetch("/api/v1/santiago-center/workshops");
        if (workshopsRes.ok) {
          const data = await workshopsRes.json();
          setWorkshops(data);
        }
      } catch {
        console.error("Error fetching workshops");
      } finally {
        setIsLoadingWorkshops(false);
      }

      // Obtener servicios
      try {
        const servicesRes = await fetch("/api/v1/santiago-center/services");
        if (servicesRes.ok) {
          const data = await servicesRes.json();
          setServices(data);
        }
      } catch {
        console.error("Error fetching services");
      } finally {
        setIsLoadingServices(false);
      }
    }

    fetchData();
  }, []);

  // Controles del carrusel
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  // Reproducción automática de testimonios
  useEffect(() => {
    if (isPlaying) {
      carouselInterval.current = setInterval(() => {
        nextSlide();
      }, 5000);
    } else {
      if (carouselInterval.current) {
        clearInterval(carouselInterval.current);
      }
    }

    return () => {
      if (carouselInterval.current) {
        clearInterval(carouselInterval.current);
      }
    };
  }, [isPlaying, nextSlide]);

  // Navegación por teclado para accesibilidad del carrusel (A11y)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      prevSlide();
    } else if (e.key === "ArrowRight") {
      nextSlide();
    }
  };

  // Filtrar oficinas para mostrar
  const getFilteredOffices = () => {
    if (!offices) return [];

    const allList: Office[] = [];
    if (offices.principal_center) allList.push(offices.principal_center);
    allList.push(...offices.satellite_centers);
    allList.push(...offices.mobile_points);

    // Agregar el Consultorio Empresarial de forma destacada
    allList.push({
      id: "consultorio-empresarial",
      type: "mobile" as const,
      name: "Consultorio Empresarial",
      address: "Atención Exprés Remota (Telefónica o Virtual)",
      schedule: "De manera rápida (20 minutos) y efectiva, respondemos las dudas generales asociadas a tu emprendimiento.",
      phone: "+56 9 3927 5633",
      email: "centro.santiago@centrossercotec.cl",
      handler_advisor: "Asesores de Guardia Sercotec"
    });

    if (activeFilter === "all") return allList;
    return allList.filter(office => office.type === activeFilter);
  };

  // Redirigir al formulario de contacto y pre-llenar "Servicio Seleccionado"
  const handleServiceContactClick = (serviceTitle: string) => {
    // 1. Pre-llenar estado del formulario
    setFormData(prev => ({
      ...prev,
      service_id: serviceTitle,
      message: `Hola, estoy interesado en recibir asesoría técnica sobre el servicio: "${serviceTitle}". Me gustaría que me contactaran.`
    }));

    // 2. Desplazamiento suave hacia la sección de contacto
    const contactSection = document.getElementById("contacto");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenRegisterModal = (workshopId: number | string = "") => {
    openModal({ workshopId });
  };


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormSuccess(null);
    setFormError(null);

    // Verificación HoneyPot (simulación de rechazo en cliente)
    if (formData.website.trim().length > 0) {
      setFormError("Solicitud rechazada por filtros de seguridad anti-spam.");
      setFormSubmitting(false);
      return;
    }

    // 1. Validación básica de campos vacíos del lado del cliente
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setFormError("Por favor completa todos los campos requeridos.");
      setFormSubmitting(false);
      return;
    }

    // 2. Validación de formato de correo electrónico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormError("Por favor ingresa un correo electrónico válido (ejemplo@correo.com).");
      setFormSubmitting(false);
      return;
    }

    // 3. Validación de número de teléfono (mínimo 8 dígitos numéricos)
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 8) {
      setFormError("Por favor ingresa un número de teléfono válido (mínimo 8 dígitos numéricos).");
      setFormSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/v1/santiago-center/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          workshop_title: workshops.find(w => w.id.toString() === formData.workshop_id)?.title || "Consulta General",
          service_title: formData.service_id || "Consulta de Negocio"
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormSuccess(result.message);
        // Limpiar formulario
        setFormData({
          name: "",
          email: "",
          phone: "",
          comuna: "Santiago",
          workshop_id: "",
          service_id: "",
          message: "",
          business_status: "idea",
          website: "",
        });
      } else {
        setFormError(result.message || "Hubo un problema al procesar tu solicitud.");
      }
    } catch {
      setFormError("Error de conexión. Inténtalo nuevamente más tarde.");
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">

        {/* Sección 1: Héroe principal */}
        <section id="inicio" className="relative py-20 lg:py-32 overflow-hidden">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">

            <div className="lg:col-span-7 flex flex-col gap-6 text-left sm:max-w-xl lg:max-w-none">

              {/* Insignias del operador y cobertura */}
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-sercotec-blue ring-1 ring-blue-700/10 dark:bg-blue-900/30 dark:text-blue-300">
                  Región Metropolitana
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-sercotec-red ring-1 ring-red-700/10 dark:bg-red-900/30 dark:text-red-300">
                  Santiago & Providencia
                </span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-slate-900 dark:text-white leading-tight">
                Centro de Desarrollo <br className="hidden sm:inline" />
                de Negocios <span className="bg-gradient-to-r from-sercotec-blue to-sercotec-red bg-clip-text text-transparent font-black">Sercotec Santiago</span>
              </h1>

              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                Acompañamos a las micro, pequeñas y medianas empresas, cooperativas y emprendedores de Santiago y Providencia. Ofrecemos asesorías técnicas personalizadas y capacitaciones gratuitas de alto valor para potenciar tu crecimiento.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <a
                  href="#servicios"
                  className="flex h-14 items-center justify-center rounded-full bg-sercotec-blue px-8 text-base font-bold text-white shadow-lg shadow-blue-500/20 hover:bg-sercotec-blue-dark hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  Nuestros Servicios
                </a>
                <button
                  onClick={() => handleOpenRegisterModal()}
                  className="flex h-14 items-center justify-center gap-2 rounded-full border-2 border-slate-300 bg-white px-8 text-base font-bold text-slate-700 hover:border-sercotec-blue hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-all"
                >
                  <span className="h-2 w-2 rounded-full bg-sercotec-red animate-ping"></span>
                  Inscribirse en Talleres
                </button>
              </div>
            </div>

            {/* Bloque gráfico interactivo premium */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-br from-sercotec-blue/10 to-sercotec-red/10 p-8 flex flex-col justify-between border border-slate-200 dark:border-slate-850 dark:from-blue-950/20 dark:to-red-950/20 overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

                <div className="relative flex justify-between items-start">
                  <div className="rounded-2xl bg-white p-3 shadow-md dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                    <svg className="h-6 w-6 text-sercotec-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-full dark:bg-slate-800 dark:text-slate-400">
                    Asesoría Gratuita Sercotec
                  </span>
                </div>

                <div className="relative my-6">
                  <span className="text-5xl font-black text-sercotec-blue dark:text-white block">
                    100%
                  </span>
                  <span className="text-sm font-bold uppercase tracking-wider text-sercotec-red dark:text-red-400 block mt-1">
                    Apoyo y Acompañamiento
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    Orientamos tus desafíos empresariales y potenciamos la sostenibilidad corporativa de manera totalmente gratuita.
                  </p>
                </div>

                <div className="relative rounded-2xl bg-slate-900/5 dark:bg-white/5 p-4 flex gap-4 items-center">
                  <div className="h-3 w-3 rounded-full bg-emerald-500 animate-ping shrink-0"></div>
                  <div className="text-[11px]">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">Acompañamiento Empresarial</span>
                    <span className="text-slate-500 dark:text-slate-400 block">Preventivo y correctivo personalizado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 2: Portafolio de Servicios (Grilla dinámica desde API) */}
        <section id="servicios" className="py-20 border-t border-slate-200 dark:border-slate-850">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block mb-2">Servicios del Centro</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Nuestra Cartera de Apoyo Empresarial
            </h2>
            <p className="mt-4 text-base text-slate-650 dark:text-slate-350">
              Ofrecemos servicios integrales estructurados en áreas clave para garantizar el funcionamiento, sostenibilidad y eficiencia de tu negocio.
            </p>
          </div>

          {isLoadingServices ? (
            <div className="flex justify-center items-center py-20">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sercotec-blue"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((srv) => {
                // Seleccionar icono según ID
                let icon = "";
                if (srv.id === "srv_preventivo") icon = "";
                else if (srv.id === "srv_correctivo") icon = "";
                else if (srv.id === "srv_gestion") icon = "";
                else if (srv.id === "srv_sostenibilidad") icon = "";
                else if (srv.id === "srv_vinculacion") icon = "";

                // Color de fondo según categoría
                let categoryColor = "bg-blue-50 text-sercotec-blue dark:bg-blue-950/30 dark:text-blue-300";
                if (srv.category === "Innovación") categoryColor = "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-300";
                else if (srv.category === "Redes") categoryColor = "bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-300";
                else if (srv.category === "Gestion") categoryColor = "bg-purple-50 text-purple-650 dark:bg-purple-950/30 dark:text-purple-300";

                return (
                  <div
                    key={srv.id}
                    className="group relative flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:border-blue-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 dark:bg-slate-900 dark:border-slate-850 dark:hover:border-blue-900 dark:hover:shadow-none"
                  >
                    <div>
                      {/* Encabezado superior de la tarjeta */}
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold ${categoryColor}`}>
                          {srv.category}
                        </span>

                        <div className="h-10 w-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center text-lg dark:bg-slate-800 dark:text-white shadow-inner">
                          {icon}
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-3 group-hover:text-sercotec-blue transition-colors">
                        {srv.title}
                      </h3>

                      <p className="text-sm text-slate-650 dark:text-slate-450 leading-relaxed mb-6">
                        {srv.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-50 dark:border-slate-850">
                      <button
                        onClick={() => handleServiceContactClick(srv.title)}
                        className="inline-flex w-full items-center justify-center rounded-xl bg-slate-50 py-3 text-xs font-extrabold text-slate-700 hover:bg-sercotec-blue hover:text-white transition-colors dark:bg-slate-800 dark:text-slate-350 dark:hover:bg-sercotec-blue"
                      >
                        Contáctanos
                        <svg className="ml-1.5 h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Sección 3: Carrusel de Testimonios (Responsivo y Accesible - A11y) */}
        <section id="actualidad" className="py-20 border-t border-slate-200 dark:border-slate-850 bg-slate-100/50 dark:bg-slate-900/10 rounded-3xl px-6 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block mb-2">Historias de Éxito</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Nuestros Clientes lo Confirman
            </h2>
            <p className="mt-4 text-base text-slate-650 dark:text-slate-350">
              Conoce el testimonio de emprendedores locales que transformaron sus ideas y negocios con el acompañamiento personalizado de nuestros asesores y mentores expertos.
            </p>
          </div>

          {/* Contenedor del carrusel accesible */}
          <div
            ref={carouselContainerRef}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setIsPlaying(false)}
            onMouseLeave={() => setIsPlaying(true)}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Testimonios e historias de éxito de pymes locales"
            className="relative max-w-4xl mx-auto rounded-3xl bg-white p-8 sm:p-12 shadow-lg border border-slate-100 dark:bg-slate-900 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-sercotec-blue"
          >

            {/* Diapositivas del carrusel dentro de región en vivo */}
            <div
              aria-live="polite"
              className="relative overflow-hidden min-h-[220px] flex items-center justify-center"
            >
              {testimonials.map((test, index) => (
                <div
                  key={test.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Testimonio ${index + 1} de ${testimonials.length}`}
                  className={`transition-all duration-500 absolute w-full flex flex-col items-center text-center space-y-6 ${index === currentSlide
                      ? "opacity-100 translate-x-0 relative z-10"
                      : "opacity-0 translate-x-8 pointer-events-none"
                    }`}
                >
                  <div className="h-16 w-16 rounded-full bg-red-50 text-3xl flex items-center justify-center font-bold text-sercotec-blue dark:bg-slate-800 dark:text-blue-400 shadow-md">
                    {test.avatar}
                  </div>

                  <blockquote className="text-base sm:text-lg italic font-medium leading-relaxed text-slate-700 dark:text-slate-300 max-w-2xl">
                    &ldquo;{test.content}&rdquo;
                  </blockquote>

                  <div>
                    <span className="block text-sm font-black text-slate-950 dark:text-white">
                      {test.name}
                    </span>
                    <span className="block text-xs text-slate-500 dark:text-slate-450">
                      {test.role} &mdash; <strong className="text-sercotec-blue dark:text-blue-400">{test.company}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Controles manuales de flechas izquierda y derecha */}
            <div className="absolute top-1/2 -translate-y-1/2 left-2 sm:-left-6">
              <button
                onClick={prevSlide}
                aria-label="Slide anterior"
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-slate-550 hover:text-sercotec-blue hover:scale-105 shadow-md active:scale-95 transition-all dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-750"
              >
                <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:-right-6">
              <button
                onClick={nextSlide}
                aria-label="Slide siguiente"
                className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-slate-550 hover:text-sercotec-blue hover:scale-105 shadow-md active:scale-95 transition-all dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-750"
              >
                <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Indicadores de puntos inferiores */}
            <div className="flex justify-center items-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  aria-label={`Ir al testimonio ${i + 1}`}
                  aria-current={i === currentSlide ? "true" : "false"}
                  className={`h-2.5 rounded-full transition-all ${i === currentSlide ? "w-8 bg-sercotec-blue dark:bg-blue-500" : "w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400"
                    }`}
                />
              ))}
            </div>

            {/* Guía de accesibilidad por teclado */}
            <span className="block text-[9px] text-center text-slate-400 dark:text-slate-500 mt-4 tracking-wider uppercase font-semibold">
              * Puedes navegar entre testimonios usando las flechas de tu teclado (izquierda / derecha)
            </span>

          </div>
        </section>

        {/* Sección 4: Acerca del Centro */}
        <section id="acerca-de" className="py-20 border-t border-slate-200 dark:border-slate-850">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:items-center">

            <div className="relative rounded-3xl bg-slate-100 border border-slate-200 p-8 dark:bg-slate-900/60 dark:border-slate-800 shadow-inner">
              <span className="text-xs font-bold text-sercotec-red dark:text-red-400 uppercase tracking-widest block mb-2">Nuestro Propósito</span>
              <h3 className="text-2xl font-black text-slate-950 dark:text-white leading-tight mb-4">
                Acompañamiento Integral y Sostenible
              </h3>
              <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed mb-6 font-medium">
                Acompañamos a las empresas y cooperativas durante todo su ciclo de desarrollo, desde la idea hasta el escalamiento, mediante diagnóstico, planes de trabajo personalizados, asesoría especializada, capacitación, mentoría y vinculación con el ecosistema.
              </p>
              <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
                Nuestro propósito es fortalecer la sostenibilidad y competitividad de los negocios, generando resultados concretos en ventas, empleo, productividad e impacto positivo para las comunas de Santiago y Providencia.
              </p>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-sercotec-blue dark:text-blue-400 block">Acerca del Centro</span>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl leading-tight">
                Centro de Desarrollo de Negocios Sercotec Santiago
              </h2>
              <p className="text-base text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
                El Centro de Desarrollo de Negocios Sercotec Santiago es un espacio de apoyo estratégico donde micro, pequeñas empresas y cooperativas reciben asesoría técnica, capacitación y vinculación personalizada y sin costo, a través de un equipo experto con foco en resultados.
              </p>
              <p className="text-base text-slate-650 dark:text-slate-350 leading-relaxed">
                Con un fuerte compromiso territorial, trabajamos junto a una red de socios públicos, privados y académicos para impulsar la profesionalización, el crecimiento sostenible y la competitividad empresarial. En las comunas de Santiago y Providencia existe un universo de más de <strong>140.000 empresas</strong> y emprendimientos.
              </p>

              {/* Grid de Impacto Real en 10 años */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
                <span className="block text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 mb-4">Impacto Económico en 10 Años de Trayectoria</span>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-2xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80">
                    <span className="block text-xl sm:text-2xl font-black text-sercotec-blue dark:text-white">10 Años</span>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">De Trayectoria</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80">
                    <span className="block text-xl sm:text-2xl font-black text-sercotec-blue dark:text-white">3.200+ / 20.000+</span>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">Empresas (Dir / Ind)</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80">
                    <span className="block text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">+$22.450M</span>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">Aumento de Ventas</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80">
                    <span className="block text-xl sm:text-2xl font-black text-sercotec-red dark:text-red-400">1.834</span>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">Empleos Creados</span>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 col-span-2">
                    <span className="block text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">+$4.752M</span>
                    <span className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-1">Financiamiento Privado Aprobado</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Nueva Sección: Alianzas Estratégicas (Quíntuple Hélice) */}
        <section id="alianzas" className="py-20 border-t border-slate-200 dark:border-slate-850 bg-gradient-to-b from-transparent to-slate-100/20 dark:to-slate-950/10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block mb-2">Sinergia y Colaboración</span>
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Alianzas Estratégicas y Quíntuple Hélice
            </h2>
            <p className="mt-4 text-base text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
              El Centro de Desarrollo de Negocios Sercotec Santiago trabaja bajo un enfoque de <strong>Quíntuple Hélice</strong>, articulando al sector público, la academia, el sector productivo, la sociedad civil y el territorio, con el objetivo de fortalecer el desarrollo empresarial sostenible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
            {/* Tarjetas de alianzas locales */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-base text-slate-650 dark:text-slate-350 leading-relaxed">
                Nuestros principales socios estratégicos en el territorio son la <strong>Ilustre Municipalidad de Santiago</strong> y la <strong>Ilustre Municipalidad de Providencia</strong>, con quienes trabajamos de manera coordinada a través de sus espacios de emprendimiento e innovación: <strong>Hub Santiago</strong> y <strong>Hub Providencia</strong>, respectivamente.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="relative rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all dark:bg-slate-900 dark:border-slate-850">
                  <div className="flex gap-4 items-center mb-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sercotec-blue/10 text-sercotec-blue font-black dark:bg-blue-500/10 dark:text-blue-400">
                      HS
                    </span>
                    <h4 className="text-base font-bold text-slate-950 dark:text-white leading-tight">Hub Santiago</h4>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Colaboración directa en infraestructura, ferias y redes de mentoría para pymes y emprendedores de la comuna de Santiago.
                  </p>
                </div>

                <div className="relative rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:border-slate-200 hover:shadow-md transition-all dark:bg-slate-900 dark:border-slate-850">
                  <div className="flex gap-4 items-center mb-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sercotec-red/10 text-sercotec-red font-black dark:bg-red-500/10 dark:text-red-400">
                      HP
                    </span>
                    <h4 className="text-base font-bold text-slate-950 dark:text-white leading-tight">Hub Providencia</h4>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Articulación e integración de servicios de apoyo especializados para expandir el alcance de los emprendedores en Providencia.
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-2">
                Estas alianzas estratégicas permiten fortalecer el despliegue territorial, ampliar el acceso a infraestructura, redes y servicios especializados, y generar un acompañamiento integral que mejora la competitividad de las empresas, promueve la innovación y contribuye al desarrollo económico local de largo plazo.
              </p>
            </div>

            {/* Ilustración visual de Quíntuple Hélice */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl border border-slate-200/60 bg-white p-8 dark:bg-slate-900 dark:border-slate-800 shadow-xl space-y-6">
                <h4 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-150 pb-2 dark:border-slate-800">
                  Dimensiones de la Quíntuple Hélice
                </h4>
                
                <div className="space-y-4">
                  {[
                    { title: "Sector Público", desc: "Sercotec, Municipalidades y Gobiernos Locales", color: "bg-blue-500" },
                    { title: "Academia e Investigación", desc: "UTEM, Universidad Autónoma, DUOC Alameda", color: "bg-red-500" },
                    { title: "Sector Productivo", desc: "Mipymes, Cooperativas y Grandes Empresas locales", color: "bg-emerald-500" },
                    { title: "Sociedad Civil", desc: "Asociaciones de Emprendedores y Gremios locales", color: "bg-purple-500" },
                    { title: "Territorio / Medioambiente", desc: "Desarrollo local, sostenible y con impacto geográfico", color: "bg-amber-500" }
                  ].map((helix, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <span className={`h-2.5 w-2.5 rounded-full ${helix.color} mt-1.5 shrink-0`}></span>
                      <div>
                        <span className="block text-xs font-bold text-slate-900 dark:text-white leading-none">{helix.title}</span>
                        <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-1">{helix.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección 5: Directorio de puntos de atención */}
        <section id="puntos-atencion" className="py-20 border-t border-slate-200 dark:border-slate-850">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-xl text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block mb-2">Presencia en Terreno</span>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Nuestros Puntos de Atención
              </h2>
              <p className="mt-4 text-base text-slate-600 dark:text-slate-350">
                Contamos con un centro principal, un centro satélite y puntos de atención móviles distribuidos estratégicamente para atenderte de forma oportuna.
              </p>
            </div>

            {/* Pestañas de filtro elegantes */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-2xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeFilter === "all" ? "bg-white text-sercotec-blue shadow-sm dark:bg-slate-800 dark:text-white" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}
              >
                Todos
              </button>
              <button
                onClick={() => setActiveFilter("principal")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeFilter === "principal" ? "bg-white text-sercotec-blue shadow-sm dark:bg-slate-800 dark:text-white" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}
              >
                Principal
              </button>
              <button
                onClick={() => setActiveFilter("satellite")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeFilter === "satellite" ? "bg-white text-sercotec-blue shadow-sm dark:bg-slate-800 dark:text-white" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}
              >
                Satelital
              </button>
              <button
                onClick={() => setActiveFilter("mobile")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeFilter === "mobile" ? "bg-white text-sercotec-blue shadow-sm dark:bg-slate-800 dark:text-white" : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}
              >
                Puntos Móviles
              </button>
            </div>
          </div>

          {isLoadingOffices ? (
            <div className="flex justify-center items-center py-20">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sercotec-blue"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {getFilteredOffices().map((office) => {
                let typeBadge = "";
                let typeText = "";
                if (office.type === "principal") {
                  typeBadge = "bg-red-50 text-sercotec-red border border-red-200 dark:bg-red-950/20 dark:text-red-300 dark:border-red-900/50";
                  typeText = "Centro Principal";
                } else if (office.type === "satellite") {
                  typeBadge = "bg-blue-50 text-sercotec-blue border border-blue-250 dark:bg-blue-950/20 dark:text-blue-300 dark:border-blue-900/50";
                  typeText = "Centro Satelital";
                } else {
                  typeBadge = "bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-300 dark:border-emerald-900/50";
                  typeText = "Punto Móvil";
                }

                return (
                  <div
                    key={office.id}
                    className="group relative flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:border-slate-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-350 dark:bg-slate-900 dark:border-slate-850 dark:hover:border-slate-800 dark:hover:shadow-none"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <span className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold ${typeBadge}`}>
                          {typeText}
                        </span>

                        <div className="text-slate-400 group-hover:text-sercotec-blue transition-colors">
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-3">
                        {office.name}
                      </h3>

                      <div className="space-y-2.5 text-sm text-slate-650 dark:text-slate-400">
                        <div className="flex gap-2">
                          <svg className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          <span>{office.address}</span>
                        </div>

                        {office.phone && (
                          <div className="flex gap-2">
                            <svg className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <a href={`tel:${office.phone.replace(/\s+/g, "")}`} className="hover:text-sercotec-blue font-semibold transition-colors">
                              {office.phone}
                            </a>
                          </div>
                        )}

                        {office.email && (
                          <div className="flex gap-2">
                            <svg className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <a href={`mailto:${office.email}`} className="hover:text-sercotec-blue font-semibold transition-colors break-all">
                              {office.email}
                            </a>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <svg className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{office.schedule}</span>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
                        {office.staff && (
                          <div className="space-y-1 text-slate-500 dark:text-slate-400">
                            {office.staff.jefe_centro && (
                              <div>
                                <span className="font-bold text-slate-700 dark:text-slate-350">Jefe del Centro: </span>
                                <span>{office.staff.jefe_centro}</span>
                              </div>
                            )}
                            {office.staff.asistente_ejecutiva && (
                              <div>
                                <span className="font-bold text-slate-700 dark:text-slate-350">Asistente Ejecutiva: </span>
                                <span>{office.staff.asistente_ejecutiva}</span>
                              </div>
                            )}
                            {office.staff.asesor_responsable && (
                              <div>
                                <span className="font-bold text-slate-700 dark:text-slate-350">Asesor Responsable: </span>
                                <span>{office.staff.asesor_responsable}</span>
                              </div>
                            )}
                          </div>
                        )}
                        {office.handler_advisor && (
                          <div className="text-slate-500 dark:text-slate-400">
                            <span className="font-bold text-slate-700 dark:text-slate-300">Asesor a Cargo: </span>
                            <span>{office.handler_advisor}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 pt-2">
                      {office.id === "consultorio-empresarial" ? (
                        <button
                          onClick={() => {
                            openModal({
                              message: "Hola, me gustaría agendar una consulta exprés de 20 minutos en el Consultorio Empresarial para resolver dudas generales sobre mi emprendimiento."
                            });
                          }}
                          className="inline-flex w-full items-center justify-center rounded-xl bg-sercotec-red px-4 py-2.5 text-xs font-extrabold text-white shadow-md hover:bg-sercotec-red-dark transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                        >
                          CLIC AQUÍ
                        </button>
                      ) : (
                        <a
                          href="#contacto"
                          onClick={() => {
                            setFormData(prev => ({
                              ...prev,
                              message: `Hola, me gustaría agendar una asesoría o atención presencial en la sede: ${office.name}.`
                            }));
                          }}
                          className="inline-flex w-full items-center justify-center rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-750 transition-colors hover:bg-sercotec-blue hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-sercotec-blue"
                        >
                          Contactar Sede
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Mapa interactivo de la Sede Principal */}
          <div className="mt-16 overflow-hidden rounded-3xl border border-slate-100 bg-white p-4 shadow-xl dark:border-slate-850 dark:bg-slate-900/60 dark:backdrop-blur-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 p-6 flex flex-col justify-between space-y-6">
                <div>
                  <span className="inline-flex items-center rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-sercotec-red border border-red-200 dark:bg-red-950/20 dark:text-red-300 dark:border-red-900/50 mb-4">
                    Sede Principal
                  </span>
                  <h3 className="text-2xl font-black text-slate-950 dark:text-white mb-3">
                    Centro de Desarrollo de Negocios Santiago
                  </h3>
                  <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
                    Te invitamos a visitarnos en nuestras modernas oficinas de atención. Estamos ubicados en un sector estratégico y de muy fácil acceso en la comuna de Santiago Centro, ideales para brindarte la mejor asesoría técnica presencial.
                  </p>
                </div>

                <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-start gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <svg className="h-5 w-5 text-sercotec-red shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <span className="font-bold text-slate-700 dark:text-slate-300 block mb-0.5">Dirección Oficial:</span>
                      <span>Av. Manuel Rodríguez Sur 749, Santiago, Región Metropolitana</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <svg className="h-5 w-5 text-sercotec-blue shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <span className="font-bold text-slate-700 dark:text-slate-300 block mb-0.5">Referencia de llegada:</span>
                      <span className="inline-block bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-[11px] font-semibold text-slate-650 dark:text-slate-300">
                        A pasos de la estación Metro Toesca (Línea 2)
                      </span>
                    </div>
                  </div>

                  <div className="pt-3">
                    <a
                      href="https://maps.google.com/?q=Av.+Manuel+Rodriguez+Sur+749,+Santiago,+Chile"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sercotec-blue px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-slate-800 transition-all hover:shadow-md dark:hover:bg-slate-700"
                    >
                      <span>Cómo llegar con Google Maps</span>
                      <span className="text-[10px]">↗</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 h-[350px] lg:h-[450px] w-full rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-inner">
                <iframe
                  src="https://maps.google.com/maps?q=Av.%20Manuel%20Rodriguez%20Sur%20749,%20Santiago,%20Chile&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa interactivo de la sede principal Av. Manuel Rodríguez Sur 749"
                  className="w-full h-full grayscale-[5%] contrast-[105%] dark:invert-[90%] dark:hue-rotate-[180deg]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Sección 6: Talleres */}
        <section id="talleres" className="py-20 border-t border-slate-200 dark:border-slate-850">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block mb-2">Capacitaciones Gratuitas</span>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Talleres y Eventos de la Semana
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-350">
              Desarrolla nuevas competencias digitales con cursos prácticos impartidos presencial y virtualmente por asesores y mentores expertos.
            </p>
          </div>

          {isLoadingWorkshops ? (
            <div className="flex justify-center items-center py-10">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sercotec-blue"></div>
            </div>
          ) : workshops.length === 0 ? (
            <div className="text-center py-10 rounded-2xl bg-white border border-slate-100 p-8 shadow-sm dark:bg-slate-900 dark:border-slate-850">
              <p className="text-slate-500">No hay talleres programados para esta semana. ¡Vuelve pronto!</p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {workshops.map((workshop) => (
                <div
                  key={workshop.id}
                  className="rounded-3xl bg-white p-6 sm:p-8 shadow-md border border-slate-100 hover:border-slate-200 hover:shadow-xl transition-all duration-300 dark:bg-slate-900 dark:border-slate-850"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-4 max-w-2xl">
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-sercotec-red dark:bg-red-950/20 dark:text-red-300">
                        {new Date(workshop.date).toLocaleDateString("es-ES", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                      </span>

                      <h3 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white">
                        {workshop.title}
                      </h3>

                      <div className="space-y-2 text-slate-650 dark:text-slate-400 text-sm sm:text-base">
                        <p>
                          <strong className="text-slate-900 dark:text-slate-100">Objetivo del Taller:</strong> {workshop.objective}
                        </p>
                        <p className="flex items-center gap-2 text-sm text-slate-500 mt-2">
                          <svg className="h-5 w-5 text-sercotec-blue shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                          Lugar: {workshop.location}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center">
                      <button
                        onClick={() => handleOpenRegisterModal(workshop.id)}
                        className="w-full md:w-auto px-8 py-4 bg-sercotec-red text-white text-base font-bold rounded-2xl shadow-lg shadow-red-500/20 hover:bg-red-650 hover:scale-[1.03] active:scale-[0.97] transition-all"
                      >
                        Inscribirse Gratis
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Sección 7: Formulario de contacto seguro (Protegido con HoneyPot) */}
        <section id="contacto" className="py-20 border-t border-slate-200 dark:border-slate-850">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-start">

            <div className="lg:col-span-5 text-left space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                ¿Listo para crecer? <br />
                Escríbenos directamente
              </h2>
              <p className="text-base text-slate-650 dark:text-slate-350 leading-relaxed">
                Completa el formulario interactivo seguro de la derecha. El equipo del <strong>Centro de Desarrollo de Negocios Sercotec Santiago</strong> analizará tu perfil para ofrecerte asesorías personalizadas y derivarte al mejor programa de capacitación de forma 100% gratuita.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sercotec-blue/10 text-sercotec-blue dark:bg-blue-950 dark:text-blue-300">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Correo de contacto</span>
                    <a href="mailto:centro.santiago@centrossercotec.cl" className="text-sm font-semibold hover:text-sercotec-blue">
                      centro.santiago@centrossercotec.cl
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-300">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.635-1.022-5.11-2.884-6.974C16.588 1.883 14.11 .859 11.48 1.859c-5.439 0-9.859 4.417-9.863 9.861a9.78 9.78 0 001.523 5.234l-1.002 3.654 3.738-.979a9.782 9.782 0 004.779 1.258zM17.65 14.77c-.314-.157-1.858-.916-2.14-.997-.282-.081-.486-.122-.69.182-.204.305-.79.997-.969 1.199-.179.204-.359.227-.673.07-1.085-.536-1.826-.856-2.56-2.112-.588-1.007-.988-2.257-1.053-2.316-.27-.24-.047-.234.113-.393.125-.125.28-.328.422-.492.141-.164.188-.282.282-.47.094-.188.047-.353-.024-.492-.07-.14-.69-1.666-.945-2.279-.248-.598-.5-.517-.69-.527-.179-.009-.387-.01-.595-.01s-.545.078-.83.39c-.286.313-1.093 1.07-1.093 2.607 0 1.537 1.116 3.02 1.272 3.23 1.123 1.56 2.457 2.66 4.316 3.39.444.175.79.28 1.1.182c.453.14.862.12 1.187.072.363-.053 1.116-.456 1.273-.896.157-.439.157-.816.11-.896-.048-.08-.18-.125-.492-.283z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">WhatsApp de Guardia</span>
                    <a href="https://wa.me/56939275633" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-emerald-500">
                      +56 9 3927 5633
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sercotec-blue/10 text-sercotec-blue dark:bg-blue-950 dark:text-blue-300">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Facebook Oficial</span>
                    <a href="https://www.facebook.com/centrodnsantiago" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-sercotec-blue">
                      facebook.com/centrodnsantiago
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sercotec-red/10 text-sercotec-red dark:bg-red-950/20 dark:text-red-300">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Instagram Oficial</span>
                    <a href="https://www.instagram.com/sercotec_cl/" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:text-sercotec-red">
                      instagram.com/sercotec_cl
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Elemento del formulario seguro */}
            <div className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 shadow-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-850">
              <form onSubmit={handleFormSubmit} className="space-y-6">

                {formSuccess && (
                  <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-250 text-emerald-800 text-sm font-semibold dark:bg-emerald-950/20 dark:text-emerald-300 dark:border-emerald-900/50">
                    {formSuccess}
                  </div>
                )}

                {formError && (
                  <div className="rounded-2xl bg-red-50 p-4 border border-red-250 text-red-800 text-sm font-semibold dark:bg-red-950/20 dark:text-red-300 dark:border-red-900/50">
                    {formError}
                  </div>
                )}

                {/* Campo invisible HoneyPot anti-spam (oculto para accesibilidad) */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleInputChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ej. Juan Pérez"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-sercotec-blue"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Ej. juan@correo.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-sercotec-blue"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      Teléfono Móvil *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ej. +56912345678"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-sercotec-blue"
                    />
                  </div>

                  <div>
                    <label htmlFor="comuna" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      Comuna de Residencia
                    </label>
                    <select
                      id="comuna"
                      name="comuna"
                      value={formData.comuna}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-sercotec-blue"
                    >
                      <option value="Santiago">Santiago</option>
                      <option value="Providencia">Providencia</option>
                      <option value="Otra">Otra comuna</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="business_status" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      Estado de tu Negocio
                    </label>
                    <select
                      id="business_status"
                      name="business_status"
                      value={formData.business_status}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-sercotec-blue"
                    >
                      <option value="idea">Tengo una idea de negocio</option>
                      <option value="informal">Tengo un negocio informal (sin inicio de act.)</option>
                      <option value="formalized">Tengo una empresa formalizada (con SII)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="service_id" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      Servicio Seleccionado
                    </label>
                    <select
                      id="service_id"
                      name="service_id"
                      value={formData.service_id}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-sercotec-blue"
                    >
                      <option value="">-- General / Consulta libre --</option>
                      {services.map(s => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label htmlFor="workshop_id" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                      Inscribirse a Taller (Opcional)
                    </label>
                    <select
                      id="workshop_id"
                      name="workshop_id"
                      value={formData.workshop_id}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-sercotec-blue"
                    >
                      <option value="">-- No deseo inscribirme en talleres en este momento --</option>
                      {workshops.map(w => (
                        <option key={w.id} value={w.id.toString()}>{w.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2">
                    Detalle de tu Consulta o Proyecto *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Cuéntanos brevemente sobre tu negocio y en qué te gustaría que te apoyemos..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:focus:border-sercotec-blue"
                  ></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={formSubmitting}
                    className="flex w-full items-center justify-center rounded-xl bg-sercotec-blue py-4 text-base font-bold text-white shadow-lg shadow-blue-500/10 hover:bg-sercotec-blue-dark active:scale-[0.99] transition-all disabled:bg-slate-400"
                  >
                    {formSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                        Procesando...
                      </span>
                    ) : (
                      "Enviar Formulario Seguro"
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>
        </section>
      </div>
  );
}
