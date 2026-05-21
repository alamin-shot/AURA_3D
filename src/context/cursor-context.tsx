"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { CursorVariant } from "@/types";

interface CursorContextValue {
  variant: CursorVariant;
  text: string;
  setVariant: (v: CursorVariant) => void;
  setText: (t: string) => void;
  onMouseEnterLink: () => void;
  onMouseLeaveLink: () => void;
  onMouseEnterButton: () => void;
  onMouseLeaveButton: () => void;
}

// ✅ Safe default — used during SSR and any component outside the provider.
// All handlers are no-ops so nothing throws during static prerendering.
const DEFAULT_CONTEXT: CursorContextValue = {
  variant: "default",
  text: "",
  setVariant: () => {},
  setText: () => {},
  onMouseEnterLink: () => {},
  onMouseLeaveLink: () => {},
  onMouseEnterButton: () => {},
  onMouseLeaveButton: () => {},
};

const CursorContext = createContext<CursorContextValue>(DEFAULT_CONTEXT);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariantState] = useState<CursorVariant>("default");
  const [text, setTextState] = useState<string>("");

  const setVariant = useCallback((v: CursorVariant) => setVariantState(v), []);
  const setText = useCallback((t: string) => setTextState(t), []);
  const onMouseEnterLink = useCallback(() => setVariantState("link"), []);
  const onMouseLeaveLink = useCallback(() => setVariantState("default"), []);
  const onMouseEnterButton = useCallback(() => setVariantState("button"), []);
  const onMouseLeaveButton = useCallback(() => setVariantState("default"), []);

  return (
    <CursorContext.Provider
      value={{
        variant,
        text,
        setVariant,
        setText,
        onMouseEnterLink,
        onMouseLeaveLink,
        onMouseEnterButton,
        onMouseLeaveButton,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
}

// ✅ No throw — returns default context during SSR instead of crashing
export function useCursorContext(): CursorContextValue {
  return useContext(CursorContext);
}
