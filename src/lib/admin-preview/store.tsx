"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import { createInitialState } from "./sampleData";
import type { PreviewAction, PreviewState } from "./types";
import { reducePreview } from "./workflow";

/**
 * In-memory store for the Admin Panel Preview. Nothing is persisted: no cookies, no browser storage, no
 * network requests. Reloading the page restores the initial sample data.
 */
function reducer(state: PreviewState, action: PreviewAction): PreviewState {
  if (action.type === "reset") return { ...createInitialState(), role: state.role };
  return reducePreview(state, action, () => new Date().toISOString());
}

interface PreviewStore {
  state: PreviewState;
  dispatch: (action: PreviewAction) => void;
}

const PreviewContext = createContext<PreviewStore | null>(null);

export function AdminPreviewProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, createInitialState);
  return <PreviewContext.Provider value={{ state, dispatch }}>{children}</PreviewContext.Provider>;
}

export function usePreview(): PreviewStore {
  const store = useContext(PreviewContext);
  if (!store) throw new Error("usePreview must be used inside AdminPreviewProvider");
  return store;
}
