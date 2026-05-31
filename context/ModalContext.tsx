"use client";

import React, { createContext, useContext, useState } from "react";

interface ModalOptions {
  workshopId?: string | number;
  serviceId?: string;
  message?: string;
}

interface ModalContextType {
  isOpen: boolean;
  workshopId: string;
  serviceId: string;
  message: string;
  openModal: (options?: ModalOptions) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [workshopId, setWorkshopId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [message, setMessage] = useState("");

  const openModal = (options?: ModalOptions) => {
    setWorkshopId(options?.workshopId?.toString() || "");
    setServiceId(options?.serviceId || "");
    setMessage(options?.message || "");
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        workshopId,
        serviceId,
        message,
        openModal,
        closeModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
