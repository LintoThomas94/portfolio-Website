"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface NavigationContextType {
  currentLocationId: number;
  changeNavigationId: (id: number) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(
  undefined,
);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentLocationId, setCurrentLocationId] = useState(0);

  const changeNavigationId = (id: number) => {
    setCurrentLocationId(id);
  };

  return (
    <NavigationContext.Provider
      value={{
        currentLocationId,
        changeNavigationId,
      }}
    >
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigationContext() {
  const context = useContext(NavigationContext);

  if (context === undefined) {
    throw new Error("useNavigationContext must be used within an AppProvider");
  }

  return context;
}
