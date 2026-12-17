"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  CURRENCY_STORAGE_KEY,
  USD_TO_PKR_RATE,
  isValidCurrency,
  type CurrencyCode,
} from "@/lib/currency";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (next: CurrencyCode) => void;
  rate: number;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "USD",
  setCurrency: () => {},
  rate: USD_TO_PKR_RATE,
});

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
        if (isValidCurrency(saved)) {
          setCurrencyState(saved);
          return;
        }
      } catch {
        // Ignore storage read errors
      }

      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (tz === "Asia/Karachi") {
          setCurrencyState("PKR");
        }
      } catch {
        // Keep USD default if timezone lookup fails
      }
    });

    return () => cancelAnimationFrame(rafId);
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, rate: USD_TO_PKR_RATE }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
