"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence } from "motion/react";
import type { NeedOption } from "@/config/site";
import { DemoModal } from "./DemoModal";

interface DemoModalContextValue {
  isOpen: boolean;
  defaultNeed: NeedOption | null;
  openDemoModal: (defaultNeed?: NeedOption) => void;
  closeDemoModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultNeed, setDefaultNeed] = useState<NeedOption | null>(null);
  const [modalKey, setModalKey] = useState(0);

  const openDemoModal = useCallback((need?: NeedOption) => {
    setDefaultNeed(need ?? null);
    setModalKey((prev) => prev + 1);
    setIsOpen(true);
  }, []);

  const closeDemoModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <DemoModalContext.Provider
      value={{ isOpen, defaultNeed, openDemoModal, closeDemoModal }}
    >
      {children}
      <AnimatePresence>
        {isOpen && (
          <DemoModal
            key={modalKey}
            defaultNeed={defaultNeed}
            onClose={closeDemoModal}
          />
        )}
      </AnimatePresence>
    </DemoModalContext.Provider>
  );
}

export function useDemoModal(): DemoModalContextValue {
  const ctx = useContext(DemoModalContext);
  if (!ctx) {
    throw new Error("useDemoModal must be used inside DemoModalProvider");
  }
  return ctx;
}
