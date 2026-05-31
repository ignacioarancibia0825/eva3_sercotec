"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { useModal } from "../context/ModalContext";

export default function Header() {
  const pathname = usePathname();
  const { openModal } = useModal();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [actualidadDropdownOpen, setActualidadDropdownOpen] = useState(false);

  const isActive = (path: string) => {
    return pathname === path;
  };

  const navLinks = [
    { label: "NOSOTROS", path: "/nosotros", icon: (
      <svg className="h-4.5 w-4.5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )},
    { label: "SERVICIOS", path: "/servicios", icon: (
      <svg className="h-4.5 w-4.5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )},
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-850 dark:bg-slate-900/80 transition-colors duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
        
        {/* Logo oficial con marca de la alianza */}
        <a href="/" className="flex items-center gap-3 focus:outline-none">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 100 100" className="h-12 w-12 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <mask id="header-logo-mask">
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
                className="fill-sercotec-blue dark:fill-blue-400"
                mask="url(#header-logo-mask)" 
              />
              <path 
                d="M 58,28 C 45,28 35,38 35,51 C 35,59 39,65 44,70 L 39,80 L 51,77 C 53,78 56,78 58,78 C 71,78 81,68 81,51 C 81,38 71,28 58,28 Z" 
                fill="#ef4444" 
                className="fill-sercotec-red dark:fill-red-400"
              />
            </svg>
            
            <div className="flex flex-col justify-center leading-none">
              <span className="text-[13px] font-black text-slate-800 dark:text-slate-100 tracking-tight leading-none">
                CENTROS
              </span>
              <span className="text-[9px] font-light text-slate-500 dark:text-slate-400 tracking-wider leading-none my-[1.5px]">
                DE NEGOCIOS
              </span>
              <span className="text-[12px] font-extrabold text-slate-800 dark:text-slate-100 tracking-normal leading-none flex flex-col">
                SERCOTEC
                <span className="h-[2px] w-full flex mt-0.5">
                  <span className="h-full w-1/2 bg-sercotec-blue dark:bg-blue-400"></span>
                  <span className="h-full w-1/2 bg-sercotec-red dark:bg-red-400"></span>
                </span>
              </span>
            </div>
          </div>

          <div className="border-l border-slate-200 dark:border-slate-800 pl-3 flex flex-col justify-center h-10">
            <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-none">
              Santiago
            </span>
          </div>
        </a>

        {/* NavBar Escritorio */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          {pathname !== "/" && (
            <a href="/" className="group relative flex items-center gap-1.5 text-xs lg:text-sm font-bold text-slate-655 transition-all py-1.5 after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-sercotec-blue after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white dark:after:bg-blue-400">
              <span className="group-hover:scale-115 group-hover:rotate-3 transition-transform duration-200 shrink-0">
                <svg className="h-4.5 w-4.5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </span>
              <span>INICIO</span>
            </a>
          )}

          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <a
                key={link.path}
                href={link.path}
                className={`group relative flex items-center gap-1.5 text-xs lg:text-sm font-bold transition-all py-1.5 after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-full after:transition-transform after:duration-300 ${
                  active
                    ? "text-sercotec-blue dark:text-white font-extrabold after:scale-x-100 after:origin-bottom-left after:bg-sercotec-blue dark:after:bg-blue-400"
                    : "text-slate-600 hover:text-sercotec-blue dark:text-slate-300 dark:hover:text-white after:scale-x-0 after:origin-bottom-right hover:after:scale-x-100 hover:after:origin-bottom-left after:bg-sercotec-blue dark:after:bg-blue-400"
                }`}
              >
                <span className="group-hover:scale-115 group-hover:rotate-6 transition-transform duration-200 shrink-0">
                  {link.icon}
                </span>
                <span>{link.label}</span>
              </a>
            );
          })}

          {/* ACTUALIDAD Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setActualidadDropdownOpen(true)}
            onMouseLeave={() => setActualidadDropdownOpen(false)}
          >
            <button 
              className={`group relative flex items-center gap-1.5 text-xs lg:text-sm font-bold transition-all py-1.5 after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-full after:transition-transform after:duration-300 cursor-pointer focus:outline-none ${
                isActive("/noticias")
                  ? "text-sercotec-blue dark:text-white font-extrabold after:scale-x-100 after:origin-bottom-left after:bg-sercotec-blue dark:after:bg-blue-400"
                  : "text-slate-600 hover:text-sercotec-blue dark:text-slate-300 dark:hover:text-white after:scale-x-0 after:origin-bottom-right hover:after:scale-x-100 hover:after:origin-bottom-left after:bg-sercotec-blue dark:after:bg-blue-400"
              }`}
              onClick={() => setActualidadDropdownOpen(!actualidadDropdownOpen)}
              aria-expanded={actualidadDropdownOpen}
              aria-haspopup="true"
            >
              <span className="group-hover:scale-115 group-hover:rotate-6 transition-transform duration-200 shrink-0">
                <svg className="h-4.5 w-4.5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </span>
              <span>ACTUALIDAD</span>
              <svg className={`h-3 w-3 text-slate-400 transition-transform ${actualidadDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown flotante */}
            {actualidadDropdownOpen && (
              <div className="absolute left-0 top-full pt-2 w-48 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="rounded-2xl bg-white p-2 shadow-2xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                  <a 
                    href="/noticias" 
                    onClick={() => setActualidadDropdownOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      isActive("/noticias")
                        ? "bg-blue-50 text-sercotec-blue dark:bg-slate-800 dark:text-white"
                        : "text-slate-700 hover:bg-slate-50 hover:text-sercotec-blue dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
                    }`}
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sercotec-blue dark:bg-slate-800 shrink-0">
                      <svg className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span>NOTICIAS</span>
                  </a>

                  <a 
                    href="https://sitios.sercotec.cl/centros-de-negocios/videos/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={() => setActualidadDropdownOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 hover:text-sercotec-blue dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white transition-all"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-sercotec-blue dark:bg-slate-800 shrink-0">
                      <svg className="h-4.5 w-4.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                      </svg>
                    </div>
                    <span>TESTIMONIOS</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* AGENDA */}
          <a
            href="/agenda"
            className={`group relative flex items-center gap-1.5 text-xs lg:text-sm font-bold transition-all py-1.5 after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-full after:transition-transform after:duration-300 ${
              isActive("/agenda")
                ? "text-sercotec-blue dark:text-white font-extrabold after:scale-x-100 after:origin-bottom-left after:bg-sercotec-blue dark:after:bg-blue-400"
                : "text-slate-600 hover:text-sercotec-blue dark:text-slate-300 dark:hover:text-white after:scale-x-0 after:origin-bottom-right hover:after:scale-x-100 hover:after:origin-bottom-left after:bg-sercotec-blue dark:after:bg-blue-400"
            }`}
          >
            <span className="group-hover:scale-115 group-hover:rotate-6 transition-transform duration-200 shrink-0">
              <svg className="h-4.5 w-4.5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
            <span>AGENDA</span>
          </a>

          {/* CONTÁCTANOS */}
          <a 
            href="https://login.sercotec.cl/Login?d=eyJkZXN0aW5vRmx1am8iOiJodHRwczovL3NvbGljaXR1ZGVzLnNlcmNvdGVjLmNsL0NvbnN1bHRhV2ViL0luZGV4IiwiZGVzdGlub1BhcmFtcyI6WyIiXSwiZGVzdGlub1BhcmFtc1ZhbHVlIjpbIiJdLCJpZGZsdWpvIjoiNyIsInJlZGlyZWN0IjpudWxsLCJjZyI6bnVsbCwiZCI6bnVsbCwidG1wZmx1am8iOm51bGx9&tmpflujo=padre-template-2.html" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group relative flex items-center gap-1.5 text-xs lg:text-sm font-bold text-slate-600 transition-all py-1.5 after:absolute after:bottom-[-2px] after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-sercotec-blue after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100 dark:text-slate-300 dark:hover:text-white dark:after:bg-blue-400"
          >
            <span className="group-hover:scale-115 group-hover:rotate-6 transition-transform duration-200 shrink-0">
              <svg className="h-4.5 w-4.5 text-current shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </span>
            <span>CONTÁCTANOS</span>
          </a>
        </nav>

        {/* Redes Sociales y Botón de Postulación */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://www.facebook.com/centrodnsantiago"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ir a Facebook oficial"
            className="p-2 text-slate-400 hover:text-sercotec-blue transition-colors dark:text-slate-500"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/sercotec_cl/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ir a Instagram oficial"
            className="p-2 text-slate-400 hover:text-sercotec-red transition-colors dark:text-slate-500"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>
          <button
            onClick={() => openModal()}
            className="rounded-full bg-sercotec-blue px-5 py-2 text-xs font-extrabold text-white shadow-md hover:bg-sercotec-blue-dark transition-all dark:bg-sercotec-blue cursor-pointer"
          >
            Postular Asesoría
          </button>
        </div>

        {/* Icono del menú móvil */}
        <div className="flex md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus:outline-none dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle Menu"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú desplegable móvil */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-6 py-4 shadow-xl dark:border-slate-800 dark:bg-slate-900 md:hidden">
          <nav className="flex flex-col gap-3">
            {pathname !== "/" && (
              <a href="/" onClick={() => setMobileMenuOpen(false)} className="text-sm font-bold text-slate-700 hover:text-sercotec-blue dark:text-slate-200 py-1">INICIO</a>
            )}

            <a href="/nosotros" onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-2 text-sm font-bold py-1 ${isActive("/nosotros") ? "text-sercotec-blue dark:text-white" : "text-slate-700 hover:text-sercotec-blue dark:text-slate-200"}`}>
              <svg className="h-4.5 w-4.5 text-sercotec-blue shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span>NOSOTROS</span>
            </a>

            <a href="/servicios" onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-2 text-sm font-bold py-1 ${isActive("/servicios") ? "text-sercotec-blue dark:text-white" : "text-slate-700 hover:text-sercotec-blue dark:text-slate-200"}`}>
              <svg className="h-4.5 w-4.5 text-sercotec-blue shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>SERVICIOS</span>
            </a>
            
            {/* Opción ACTUALIDAD en móvil con submenú */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200 py-1">
                <svg className="h-4.5 w-4.5 text-sercotec-blue shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
                <span>ACTUALIDAD</span>
              </div>
              <div className="pl-6 border-l-2 border-slate-200 dark:border-slate-800 space-y-2 mt-1">
                <a 
                  href="/noticias" 
                  onClick={() => setMobileMenuOpen(false)} 
                  className={`flex items-center gap-2 text-xs font-bold py-1 ${isActive("/noticias") ? "text-sercotec-blue" : "text-slate-650 hover:text-sercotec-blue dark:text-slate-400"}`}
                >
                  <svg className="h-3.5 w-3.5 text-sercotec-blue shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>NOTICIAS</span>
                </a>

                <a 
                  href="https://sitios.sercotec.cl/centros-de-negocios/videos/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)} 
                  className="flex items-center gap-2 text-xs font-bold text-slate-650 hover:text-sercotec-blue dark:text-slate-400 py-1"
                >
                  <svg className="h-3.5 w-3.5 text-sercotec-blue shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                  </svg>
                  <span>TESTIMONIOS</span>
                </a>
              </div>
            </div>

            <a href="/agenda" onClick={() => setMobileMenuOpen(false)} className={`flex items-center gap-2 text-sm font-bold py-1 ${isActive("/agenda") ? "text-sercotec-blue dark:text-white" : "text-slate-700 hover:text-sercotec-blue dark:text-slate-200"}`}>
              <svg className="h-4.5 w-4.5 text-sercotec-blue shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>AGENDA</span>
            </a>

            <a 
              href="https://login.sercotec.cl/Login?d=eyJkZXN0aW5vRmx1am8iOiJodHRwczovL3NvbGljaXR1ZGVzLnNlcmNvdGVjLmNsL0NvbnN1bHRhV2ViL0luZGV4IiwiZGVzdGlub1BhcmFtcyI6WyIiXSwiZGVzdGlub1BhcmFtc1ZhbHVlIjpbIiJdLCJpZGZsdWpvIjoiNyIsInJlZGlyZWN0IjpudWxsLCJjZyI6bnVsbCwiZCI6bnVsbCwidG1wZmx1am8iOm51bGx9&tmpflujo=padre-template-2.html" 
              target="_blank" 
              rel="noopener noreferrer" 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-sm font-bold text-slate-700 hover:text-sercotec-blue dark:text-slate-200 py-1"
            >
              CONTÁCTANOS
            </a>

            <div className="flex items-center gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              <a
                href="https://www.facebook.com/centrodnsantiago"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-550 flex items-center gap-1.5 text-xs font-bold hover:text-sercotec-blue transition-colors"
              >
                <svg className="h-5 w-5 text-sercotec-blue" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/sercotec_cl/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-550 flex items-center gap-1.5 text-xs font-bold hover:text-sercotec-red transition-colors"
              >
                <svg className="h-5 w-5 text-sercotec-red" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
                <span>Instagram</span>
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openModal();
              }}
              className="mt-2 w-full rounded-full bg-sercotec-blue py-3 text-center text-sm font-bold text-white shadow-md hover:bg-sercotec-blue-dark transition-all cursor-pointer"
            >
              Postular Asesoría
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
