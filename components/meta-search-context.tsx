"use client";

import * as React from "react";

interface MetaSearchContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
}

const MetaSearchContext = React.createContext<
  MetaSearchContextType | undefined
>(undefined);

export function useMetaSearch() {
  const context = React.useContext(MetaSearchContext);
  if (context === undefined) {
    throw new Error("useMetaSearch must be used within a MetaSearchProvider");
  }
  return context;
}

export function MetaSearchContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);

  const toggle = React.useCallback(() => {
    setOpen((prev) => !prev);
  }, []);

  const value = React.useMemo(
    () => ({
      open,
      setOpen,
      toggle,
    }),
    [open, toggle]
  );

  return (
    <MetaSearchContext.Provider value={value}>
      {children}
    </MetaSearchContext.Provider>
  );
}
