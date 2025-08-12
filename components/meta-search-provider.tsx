"use client";

import * as React from "react";
import { MetaSearch } from "./meta-search";
import {
  MetaSearchContextProvider,
  useMetaSearch,
} from "./meta-search-context";

interface MetaSearchProviderProps {
  children: React.ReactNode;
}

function MetaSearchContent({ children }: { children: React.ReactNode }) {
  const { open, setOpen, toggle } = useMetaSearch();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [toggle, setOpen]);

  return (
    <>
      {children}
      <MetaSearch open={open} onOpenChange={setOpen} />
    </>
  );
}

export function MetaSearchProvider({ children }: MetaSearchProviderProps) {
  return (
    <MetaSearchContextProvider>
      <MetaSearchContent>{children}</MetaSearchContent>
    </MetaSearchContextProvider>
  );
}
