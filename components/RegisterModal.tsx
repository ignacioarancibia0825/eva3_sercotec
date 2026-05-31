"use client";

import React, { useState, useEffect } from "react";
import { useModal } from "../context/ModalContext";

interface Workshop {
  id: number;
  title: string;
}

interface Service {
  id: string;
  title: string;
}

export default function RegisterModal() {
  const { isOpen, closeModal, workshopId, serviceId, message } = useModal();

  const [workshops, setWorkshops] = useState<Workshop[]>([]);
  const [services, setServices] = useState<Service[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    comuna: "Santiago",
    workshop_id: "",
    service_id: "",
    message: "",
    business_status: "idea",
    website: "", // HoneyPot anti-spam
  });

  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Cargar talleres y servicios cuando el modal se monte
  useEffect(() => {
    async function fetchDropdownData() {
      try {
        const workshopsRes = await fetch("/api/v1/santiago-center/workshops");
        if (workshopsRes.ok) {
          const data = await workshopsRes.json();
          setWorkshops(data);
        }
      } catch (err) {
        console.error("Error fetching workshops in modal", err);
      }

      try {
        const servicesRes = await fetch("/api/v1/santiago-center/services");
        if (servicesRes.ok) {
          const data = await servicesRes.json();
          setServices(data);
        }
      } catch (err) {
        console.error("Error fetching services in modal", err);
      }
    }

    fetchDropdownData();
  }, []);

  // Sincronizar el formulario con los valores iniciales provistos por el contexto cuando el modal se abra
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        comuna: "Santiago",
        workshop_id: workshopId || "",
        service_id: serviceId || "",
        message: message || (workshopId ? "Hola, me gustaría inscribirme en este taller gratuito." : ""),
        business_status: "idea",
        website: "",
      });
      setFormSuccess(null);
      setFormError(null);
    }
  }, [isOpen, workshopId, serviceId, message]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormSuccess(null);
    setFormError(null);

    // HoneyPot anti-spam check
    if (formData.website.trim().length > 0) {
      setFormError("Solicitud rechazada por filtros de seguridad anti-spam.");
      setFormSubmitting(false);
      return;
    }

    // Validación de campos requeridos
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setFormError("Por favor completa todos los campos requeridos.");
      setFormSubmitting(false);
      return;
    }

    // Validación de formato de correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFormError("Por favor ingresa un correo electrónico válido (ejemplo@correo.com).");
      setFormSubmitting(false);
      return;
    }

    // Validación de número de teléfono (mínimo 8 dígitos numéricos)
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
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          workshop_title: workshops.find((w) => w.id.toString() === formData.workshop_id)?.title || "Consulta General",
          service_title: formData.service_id || "Consulta de Negocio",
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormSuccess(result.message || "¡Solicitud registrada con éxito! Nos comunicaremos contigo a la brevedad.");
        
        // Limpiar el formulario excepto campos que puedan ser necesarios para confirmación
        setFormData((prev) => ({
          ...prev,
          name: "",
          email: "",
          phone: "",
          message: "",
          website: "",
        }));
      } else {
        setFormError(result.message || "Hubo un problema al procesar tu solicitud.");
      }
    } catch (err) {
      console.error("Error submitting contact form", err);
      setFormError("Error de conexión. Inténtalo nuevamente más tarde.");
    } finally {
      setFormSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 dark:bg-slate-900 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-800 rounded-full dark:hover:bg-slate-800 dark:hover:text-white transition-all focus:outline-none"
          aria-label="Cerrar modal"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <h3 className="text-xl sm:text-2xl font-black text-slate-950 dark:text-white mb-6">
          {formData.workshop_id ? "Inscripción Gratuita a Taller" : "Solicitud de Asesoría Técnica"}
        </h3>

        <form onSubmit={handleFormSubmit} className="space-y-6">
          {formSuccess && (
            <div className="rounded-2xl bg-emerald-50 p-4 border border-emerald-250 text-emerald-800 text-sm font-semibold dark:bg-emerald-950/20 dark:text-emerald-300">
              {formSuccess}
            </div>
          )}

          {formError && (
            <div className="rounded-2xl bg-red-50 p-4 border border-red-250 text-red-800 text-sm font-semibold dark:bg-red-950/20 dark:text-red-300">
              {formError}
            </div>
          )}

          {/* Campo invisible HoneyPot anti-spam */}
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
              <label htmlFor="modal-name" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Nombre Completo *
              </label>
              <input
                type="text"
                id="modal-name"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Juan Pérez"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="modal-email" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Correo Electrónico *
              </label>
              <input
                type="email"
                id="modal-email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="juan@correo.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="modal-phone" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Teléfono *
              </label>
              <input
                type="tel"
                id="modal-phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+56 9 1234 5678"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label htmlFor="modal-comuna" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Comuna de Residencia
              </label>
              <select
                id="modal-comuna"
                name="comuna"
                value={formData.comuna}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="Santiago">Santiago</option>
                <option value="Providencia">Providencia</option>
                <option value="Otra">Otra comuna</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="modal-status" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Estado de tu Negocio
              </label>
              <select
                id="modal-status"
                name="business_status"
                value={formData.business_status}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="idea">Tengo una idea de negocio</option>
                <option value="informal">Tengo un negocio informal</option>
                <option value="formalized">Tengo una empresa formalizada</option>
              </select>
            </div>

            <div>
              <label htmlFor="modal-service" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                Servicio de Interés
              </label>
              <select
                id="modal-service"
                name="service_id"
                value={formData.service_id}
                onChange={handleInputChange}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="">-- Consulta / Asesoría General --</option>
                {services.map((srv) => (
                  <option key={srv.id} value={srv.title}>
                    {srv.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Selector de Taller */}
          <div>
            <label htmlFor="modal-workshop" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
              Taller a Inscribir (Opcional)
            </label>
            <select
              id="modal-workshop"
              name="workshop_id"
              value={formData.workshop_id}
              onChange={handleInputChange}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            >
              <option value="">-- Consulta General / Sin Taller --</option>
              {workshops.map((w) => (
                <option key={w.id} value={w.id.toString()}>
                  {w.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="modal-message" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
              Mensaje o Descripción breve *
            </label>
            <textarea
              id="modal-message"
              name="message"
              required
              rows={3}
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Por favor indícanos qué esperas lograr con este taller/asesoría..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm focus:border-sercotec-blue focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100"
            ></textarea>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={closeModal}
              className="w-1/3 rounded-xl border border-slate-200 bg-white py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 transition-all cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={formSubmitting}
              className="w-2/3 rounded-xl bg-sercotec-blue py-3.5 text-sm font-bold text-white hover:bg-sercotec-blue-dark active:scale-[0.99] transition-all disabled:bg-slate-400 cursor-pointer"
            >
              {formSubmitting ? "Registrando..." : "Completar Inscripción"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
