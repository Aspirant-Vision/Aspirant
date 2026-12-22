"use client";

import React, { createContext, useContext, useState } from "react";
import { CounselingModal } from "./counseling-modal";

export interface CounselingModalOptions {
  imageUrl?: string | null;
  redirectUrl?: string | null;
}

interface CounselingModalContextType {
  isOpen: boolean;
  openModal: (collegePref?: string, options?: CounselingModalOptions) => void;
  closeModal: () => void;
  collegePref: string;
  imageUrl: string | null;
  redirectUrl: string | null;
}

const CounselingModalContext = createContext<CounselingModalContextType | undefined>(undefined);

export function CounselingModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [collegePref, setCollegePref] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);

  const openModal = (pref = "", options?: CounselingModalOptions) => {
    setCollegePref(pref);
    setImageUrl(options?.imageUrl || null);
    setRedirectUrl(options?.redirectUrl || null);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setCollegePref("");
    setImageUrl(null);
    setRedirectUrl(null);
  };

  return (
    <CounselingModalContext.Provider
      value={{ isOpen, openModal, closeModal, collegePref, imageUrl, redirectUrl }}
    >
      {children}
      <CounselingModal
        isOpen={isOpen}
        onClose={closeModal}
        initialCollege={collegePref}
        backgroundImageUrl={imageUrl}
        redirectUrl={redirectUrl}
      />
    </CounselingModalContext.Provider>
  );
}

export function useCounselingModal() {
  const context = useContext(CounselingModalContext);
  if (!context) {
    throw new Error("useCounselingModal must be used within a CounselingModalProvider");
  }
  return context;
}
