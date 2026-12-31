"use client";

import React, { createContext, useContext, useState } from "react";
import { CounselingModal } from "./counseling-modal";

export interface CounselingModalOptions {
  imageUrl?: string | null;
  logoUrl?: string | null;
  courseName?: string | null;
  courseOptions?: string[] | null;
  collectMarks?: boolean;
  redirectUrl?: string | null;
  applicationLink?: string | null;
}

interface CounselingModalContextType {
  isOpen: boolean;
  openModal: (collegePref?: string, options?: CounselingModalOptions) => void;
  closeModal: () => void;
  collegePref: string;
  imageUrl: string | null;
  logoUrl: string | null;
  courseName: string | null;
  courseOptions: string[] | null;
  collectMarks: boolean;
  redirectUrl: string | null;
  applicationLink: string | null;
}

const CounselingModalContext = createContext<CounselingModalContextType | undefined>(undefined);

export function CounselingModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [collegePref, setCollegePref] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [courseName, setCourseName] = useState<string | null>(null);
  const [courseOptions, setCourseOptions] = useState<string[] | null>(null);
  const [collectMarks, setCollectMarks] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState<string | null>(null);
  const [applicationLink, setApplicationLink] = useState<string | null>(null);

  const openModal = (pref = "", options?: CounselingModalOptions) => {
    setCollegePref(pref);
    setImageUrl(options?.imageUrl || null);
    setLogoUrl(options?.logoUrl || null);
    setCourseName(options?.courseName || null);
    setCourseOptions(options?.courseOptions || null);
    setCollectMarks(Boolean(options?.collectMarks));
    setRedirectUrl(options?.redirectUrl || null);
    setApplicationLink(options?.applicationLink || null);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setCollegePref("");
    setImageUrl(null);
    setLogoUrl(null);
    setCourseName(null);
    setCourseOptions(null);
    setCollectMarks(false);
    setRedirectUrl(null);
    setApplicationLink(null);
  };

  return (
    <CounselingModalContext.Provider
      value={{
        isOpen,
        openModal,
        closeModal,
        collegePref,
        imageUrl,
        logoUrl,
        courseName,
        courseOptions,
        collectMarks,
        redirectUrl,
        applicationLink,
      }}
    >
      {children}
      <CounselingModal
        isOpen={isOpen}
        onClose={closeModal}
        initialCollege={collegePref}
        backgroundImageUrl={imageUrl}
        logoUrl={logoUrl}
        preselectedCourse={courseName}
        courseOptions={courseOptions}
        collectMarks={collectMarks}
        redirectUrl={redirectUrl}
        applicationLink={applicationLink}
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
