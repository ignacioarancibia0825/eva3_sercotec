"use client";

import { useModal } from "../../context/ModalContext";

export default function NosotrosPage() {
  const { openModal } = useModal();

  return (
    <div className="py-10">
      {/* Encabezado de la página - Estilo Premium Sercotec */}
      <section className="relative w-full rounded-3xl overflow-hidden shadow-2xl mb-16 bg-gradient-to-br from-sercotec-blue-dark via-sercotec-blue to-slate-900 text-white p-8 sm:p-12 border border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_100%_0%,rgba(239,68,68,0.15),transparent)]"></div>
        <div className="relative max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block">
            Acerca de Nosotros
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none uppercase">
            Nosotros
          </h1>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            Descubre la historia, la vocación y la alianza internacional que da vida a la red de apoyo para micro y pequeñas empresas de Chile.
          </p>
        </div>
      </section>

      {/* Sección de Contenido Alterno con Fotos */}
      <section className="space-y-20 mb-20">
        {/* Bloque 1: Presentación general */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-blue dark:text-blue-400 block">
              Nuestra Misión
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white leading-tight">
              Impulsando el crecimiento sostenible de las mipymes
            </h2>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-350 leading-relaxed font-medium">
              Centros de Desarrollo de Negocios es un programa de Sercotec que busca impulsar el crecimiento de las mipymes y cooperativas de Chile, a través de un servicio gratuito basado en el acompañamiento, la asesoría técnica especializada, las vinculaciones estratégicas y el fortalecimiento de capacidades empresariales que contribuyan a la sostenibilidad económica de las empresas atendidas.
            </p>
          </div>
          
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-250 bg-white p-3 dark:bg-slate-900 dark:border-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/sbdc_advisor_client.png" 
                alt="Asesor de Sercotec atendiendo a un microempresario"
                className="w-full h-auto object-cover rounded-2xl aspect-[4/3]"
              />
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center italic">
              Asesoría técnica individual orientada al crecimiento y la digitalización de los negocios.
            </span>
          </div>
        </div>

        {/* Bloque 2: Origen y Alianza Internacional SBDC */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col items-center order-2 lg:order-1">
            <div className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-250 bg-white p-3 dark:bg-slate-900 dark:border-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/sbdc_staff_outside.jpg" 
                alt="Equipo de profesionales en el exterior de un Centro de Negocios Sercotec"
                className="w-full h-auto object-cover rounded-2xl aspect-[16/9] lg:aspect-auto"
              />
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center italic">
              La red nacional está inspirada en la red internacional estadounidense de los SBDC.
            </span>
          </div>

          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-red dark:text-red-400 block">
              Alianza Internacional
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white leading-tight">
              El nacimiento del programa y el exitoso modelo SBDC
            </h2>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-350 leading-relaxed font-medium">
              El programa Centros de Desarrollo de Negocios nace de un acuerdo suscrito entre los gobiernos de Chile y Estados Unidos en junio de 2014, con el objetivo de promover el emprendimiento y el crecimiento de las empresas de menor tamaño locales, estrategia inspirada en el modelo de los Small Business Development Centers (SBDC), una red de puntos de atención integral y principal fuente de asesoría técnica para las micro y pequeñas empresas estadounidenseas.
            </p>
          </div>
        </div>

        {/* Bloque 3: Realidad Chilena e Impacto Económico */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-sercotec-blue dark:text-blue-400 block">
              Impacto Real
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 dark:text-white leading-tight">
              Adaptación local y medición permanente de impacto económico
            </h2>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-350 leading-relaxed font-medium">
              Incorporando elementos propios de la realidad chilena, el programa se implementa formalmente en el país en octubre del año 2015 y con el tiempo se ha ido adaptando a las necesidades particulares que experimentan las mipymes y cooperativas, contribuyendo a su sostenibilidad a través de la generación de un impacto económico en los negocios asesorados, centrado principalmente en el aumento de sus ventas, empleo e inversión.
            </p>
          </div>
          
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-250 bg-white p-3 dark:bg-slate-900 dark:border-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/sbdc_staff_inside.jpg" 
                alt="Equipo del Centro de Negocios cooperando en la recepción"
                className="w-full h-auto object-cover rounded-2xl aspect-[4/3]"
              />
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 mt-2 text-center italic">
              Acompañamiento cercano de profesionales comprometidos con el desarrollo local.
            </span>
          </div>
        </div>
      </section>

      {/* Sección: Call to Action (Postular Asesoría) */}
      <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-center text-white shadow-2xl relative overflow-hidden mb-12">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(15,76,129,0.4),transparent)]"></div>
        <div className="relative max-w-2xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black uppercase">
            ¿Listo para impulsar el crecimiento de tu negocio?
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Inscríbete hoy en nuestro programa y recibe asesoría técnica integral 100% gratuita y personalizada para formalizar, digitalizar o expandir tu empresa.
          </p>
          <button
            onClick={() => openModal()}
            className="inline-flex h-14 items-center justify-center rounded-full bg-sercotec-blue px-10 text-base font-bold text-white shadow-lg hover:bg-sercotec-blue-dark hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer font-sans"
          >
            Comenzar Asesoría Gratuita
          </button>
        </div>
      </section>
    </div>
  );
}
