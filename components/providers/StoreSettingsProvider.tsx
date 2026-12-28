"use client";

import React, { createContext, useContext, useState } from "react";
import {
  DEFAULT_STORE_SETTINGS,
  type StoreSettings,
} from "@/lib/mock-data";

interface StoreSettingsContextValue {
  settings: StoreSettings;
  setSettings: React.Dispatch<React.SetStateAction<StoreSettings>>;
}

const StoreSettingsContext = createContext<StoreSettingsContextValue>({
  settings: DEFAULT_STORE_SETTINGS,
  setSettings: () => {},
});

export function StoreSettingsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<StoreSettings>(
    DEFAULT_STORE_SETTINGS
  );

  return (
    <StoreSettingsContext.Provider value={{ settings, setSettings }}>
      {children}
    </StoreSettingsContext.Provider>
  );
}

export function useStoreSettings() {
  return useContext(StoreSettingsContext);
}
