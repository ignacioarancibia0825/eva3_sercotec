"use client";

import { useModal } from "../../context/ModalContext";

export default function ServiciosPage() {
  const { openModal } = useModal();

  return (
    <div className="py-10">
      {/* Banner Sercotec - Slogan visual estilizado */}
      <section className="relative w-full rounded-3xl overflow-hidden shadow-2xl mb-16 border border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[360px]">
          
          {/* Slogan - Colores de marca y tipografía premium */}
          <div className="lg:col-span-6 bg-sercotec-blue-dark dark:bg-slate-900 p-8 sm:p-12 flex flex-col justify-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_0%_0%,rgba(15,76,129,0.3),transparent)]"></div>
            
            <div className="relative space-y-4">
              <div className="flex items-center">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-sercotec-blue-dark font-extrabold text-sm shadow-md animate-pulse">
                  tu
                </span>
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ml-2 uppercase text-white">
                  PROYECTO
                </span>
              </div>
              
              <div className="text-2xl sm:text-3xl font-bold italic text-slate-200 pl-4 font-serif flex items-center gap-2">
                <span className="text-sercotec-red text-3xl font-black">+</span>
                <span>Nuestra ASESORÍA</span>
              </div>

              <div className="pt-2 border-t border-slate-700 max-w-[280px]">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-sercotec-red bg-clip-text text-transparent uppercase">
                  Un mejor NEGOCIO
                </span>
              </div>
              
              <p className="text-xs text-slate-300 leading-relaxed pt-4 max-w-md">
                Apoyamos a microempresas, cooperativas y emprendedores de Santiago y Providencia con asesoría técnica dedicada de primer nivel.
              </p>
            </div>
          </div>

          {/* Imagen - Fotografía Premium del Banner */}
          <div className="lg:col-span-6 relative min-h-[250px] lg:min-h-full bg-slate-100 dark:bg-slate-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/sercotec_banner_mechanic.jpg" 
              alt="Emprendimiento de Alianza Sercotec"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sercotec-blue-dark/50 to-transparent lg:from-transparent"></div>
          </div>

        </div>
      </section>

      {/* Sección de información de servicios */}
      <section className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-850 mb-16">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block mb-2">
            Información de Impacto
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 border-b pb-4 border-slate-100 dark:border-slate-800">
            Nuestros Servicios
          </h1>
          
          <div className="space-y-6 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            <p className="font-medium text-slate-850 dark:text-slate-200">
              Los Centros de Desarrollo de Negocios son espacios de carácter inclusivo y abierto a las mipymes y cooperativas, donde son atendidas por profesionales especialistas en negocios, quienes les entregan asesoría gratuita, asistencia técnica individual y capacitación que les permita contar con herramientas para aumentar sus ventas, fortalecer la creación de empleos formales, aumentar la inversión, formalizar los nuevos negocios, mejorar la gestión y crecer en el tiempo, generando impacto económico y asegurando su sostenibilidad.
            </p>
            
            <div className="rounded-2xl bg-blue-50/50 p-6 border-l-4 border-sercotec-blue dark:bg-slate-850 dark:border-blue-500 my-8">
              <p className="text-sercotec-blue-dark dark:text-slate-200 font-medium italic">
                "En los Centros de Desarrollo de Negocios las empresas acceden a un servicio de asesoría integral según sus propias necesidades. Esta inicia con un diagnóstico, en base al cual se define un plan de trabajo consensuado con la mipyme o cooperativa atendida, continuando con un acompañamiento de mediano a largo plazo para asegurar un efectivo resultado económico en los negocios, el cual que se va midiendo de manera permanente."
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button
              onClick={() => openModal()}
              className="flex h-14 items-center justify-center rounded-full bg-sercotec-blue px-8 text-base font-bold text-white shadow-lg hover:bg-sercotec-blue-dark hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer font-sans"
            >
              Iniciar Plan de Trabajo Gratuito
            </button>
            <a
              href="#metodologia"
              className="flex h-14 items-center justify-center rounded-full border-2 border-slate-300 px-8 text-base font-bold text-slate-750 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 transition-all font-sans"
            >
              Ver Portafolio de Áreas
            </a>
          </div>
        </div>
      </section>

      {/* Sección: Beneficios y Público Objetivo */}
      <section id="metodologia" className="py-16 border-t border-slate-200 dark:border-slate-800 space-y-16">
        
        {/* Bloque 1: Servicios e Impacto en el Tiempo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Card 1 */}
          <div className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-850">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block mb-2">
              Nuestra Oferta
            </span>
            <h3 className="text-2xl font-black text-slate-950 dark:text-white mb-6">
              Los servicios de los centros incluyen:
            </h3>
            
            <ul className="space-y-4">
              {[
                "Asesoría de alto valor en gestión empresarial.",
                "Capacitación general y especializada.",
                "Acceso a potenciales productos y servicios financieros.",
                "Investigación aplicada de negocio y mercado.",
                "Articulación con el ecosistema productivo local y potencial participación en iniciativas de encadenamientos productivos."
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sercotec-blue dark:bg-blue-950/50 dark:text-blue-400 mt-0.5">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-sm sm:text-base text-slate-750 dark:text-slate-350 font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Imagen 1 (Éxito en el Tiempo) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-white p-4 dark:bg-slate-900 dark:border-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/sbdc_success_time.png" 
                alt="Curva de éxito e intervención de un Centro de Desarrollo de Negocios SBDC"
                className="w-full h-auto object-contain rounded-2xl"
              />
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-3 text-center italic">
              Gráfico de intervención y valor agregado del modelo SBDC en el tiempo.
            </span>
          </div>
        </div>

        {/* Bloque 2: Dirigido a & Proceso Metodológico */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-8">
          
          {/* Imagen 2 (Diagrama de Flujo de Acompañamiento) - Izquierda en desktop */}
          <div className="lg:col-span-6 flex flex-col items-center order-2 lg:order-1">
            <div className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-white p-4 dark:bg-slate-900 dark:border-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/sbdc_stages_flow.png" 
                alt="Diagrama de etapas de acompañamiento y seguimiento de impactos"
                className="w-full h-auto object-contain rounded-2xl"
              />
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-3 text-center italic">
              Diagrama de etapas: desde el contacto inicial hasta la medición de resultados de impacto.
            </span>
          </div>

          {/* Card 2 - Derecha en desktop */}
          <div className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-3xl shadow-xl border border-slate-100 dark:bg-slate-900 dark:border-slate-850 order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block mb-2">
              Público Objetivo
            </span>
            <h3 className="text-2xl font-black text-slate-950 dark:text-white mb-6">
              ¿A quiénes están dirigidos?
            </h3>
            
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-350 leading-relaxed font-medium">
              Micro y pequeñas empresas y cooperativas en busca de oportunidades o formas de mejorar su gestión para impulsar su crecimiento; que presenten un problema específico o una necesidad que deba ser resuelta; o que requieran innovar en sus productos y/o procesos para acelerar su desempeño empresarial, ya sea de forma integral o en base a requerimientos más específicos.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}
