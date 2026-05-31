"use client";

import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-sercotec-blue-dark text-slate-100 dark:bg-slate-950 border-t border-slate-900/50 py-16 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Columna de presentación */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 100 100" className="h-10 w-10 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <mask id="footer-logo-mask">
                    <rect width="100" height="100" fill="white" />
                    <path 
                      d="M 58,28 C 45,28 35,38 35,51 C 35,59 39,65 44,70 L 39,80 L 51,77 C 53,78 56,78 58,78 C 71,78 81,68 81,51 C 81,38 71,28 58,28 Z" 
                      fill="black" 
                      stroke="black" 
                      strokeWidth="8" 
                      strokeLinejoin="round" 
                    />
                  </mask>
                </defs>
                <path 
                  d="M 42,15 C 22,15 6,30 6,50 C 6,62 11,72 18,80 L 10,95 L 29,90 C 33,92 37,93 42,93 C 62,93 78,78 78,50 C 78,30 62,15 42,15 Z" 
                  fill="#0f4c81" 
                  className="fill-sercotec-blue"
                  mask="url(#footer-logo-mask)" 
                />
                <path 
                  d="M 58,28 C 45,28 35,38 35,51 C 35,59 39,65 44,70 L 39,80 L 51,77 C 53,78 56,78 58,78 C 71,78 81,68 81,51 C 81,38 71,28 58,28 Z" 
                  fill="#ef4444" 
                  className="fill-sercotec-red"
                />
              </svg>
              
              <div className="flex flex-col justify-center leading-none">
                <span className="text-[12px] font-black text-white tracking-tight leading-none">
                  CENTROS
                </span>
                <span className="text-[8px] font-light text-slate-350 tracking-wider leading-none my-[1px]">
                  DE NEGOCIOS
                </span>
                <span className="text-[11px] font-extrabold text-white tracking-normal leading-none flex flex-col">
                  SERCOTEC
                  <span className="h-[2px] w-full flex mt-0.5">
                    <span className="h-full w-1/2 bg-sercotec-blue"></span>
                    <span className="h-full w-1/2 bg-sercotec-red"></span>
                  </span>
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-200 dark:text-slate-350 leading-relaxed mt-2 font-medium">
              Impulsando la sostenibilidad, la incorporación digital de microempresas y el crecimiento del ecosistema emprendedor en Santiago y Providencia.
            </p>
          </div>

          {/* Enlaces Útiles */}
          <div>
            <span className="block text-xs font-bold text-white uppercase tracking-widest mb-4">Enlaces Útiles</span>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a href="/" className="text-slate-200 hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="/nosotros" className="text-slate-200 hover:text-white transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <a href="/servicios" className="text-slate-200 hover:text-white transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="/agenda" className="text-slate-200 hover:text-white transition-colors">
                  Agenda de Talleres
                </a>
              </li>
              <li>
                <a href="/noticias" className="text-slate-200 hover:text-white transition-colors">
                  Actualidad y Noticias
                </a>
              </li>
              <li>
                <a
                  href="https://sitios.sercotec.cl/centros-de-negocios/centro-de-desarrollo-de-negocios-santiago/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Sitio Oficial Sercotec</span>
                  <span className="text-[10px]">↗</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contacto corporativo */}
          <div className="space-y-3 text-slate-200 text-xs font-semibold">
            <span className="block text-xs font-bold text-white uppercase tracking-widest mb-1">
              Contacto Corporativo
            </span>
            <span className="block">Fono: +56 9 3927 5633</span>
            <span className="block">Email: centro.santiago@centrossercotec.cl</span>
            <span className="block break-words">
              Dirección: Manuel Rodríguez Sur 749, Santiago (Metro Toesca)
            </span>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 text-center text-xs text-slate-300 dark:text-slate-400 font-semibold">
          &copy; {currentYear} Centro de Desarrollo de Negocios Sercotec Santiago. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
