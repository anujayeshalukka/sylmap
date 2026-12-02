"use client";

import { createContext, useContext, useReducer, type ReactNode } from "react";
import type { PreviewAction, PreviewState, ReferenceOptions } from "./types";
import { reducePreview } from "./workflow";

/**
 * Simulated, in-memory data source for the Admin Panel Preview (prototype only — replace, do not reuse).
 *
 * The provider receives its starting data and reference options as props, so the sample data is plugged in
 * only by the route layout. Nothing is persisted: no cookies, no browser storage, no network requests.
 * Reloading the page restores the initial data.
 */
interface PreviewStore {
  state: PreviewState;
  options: ReferenceOptions;
  dispatch: (action: PreviewAction) => void;
}

const PreviewContext = createContext<PreviewStore | null>(null);

export function AdminPreviewProvider({
  initialState,
  options,
  children,
}: {
  initialState: PreviewState;
  options: ReferenceOptions;
  children: ReactNode;
}) {
  const [state, dispatch] = useReducer(
    (current: PreviewState, action: PreviewAction): PreviewState =>
      action.type === "reset"
        ? { ...initialState, role: current.role }
        : reducePreview(current, action, () => new Date().toISOString()),
    initialState,
  );
  return <PreviewContext.Provider value={{ state, options, dispatch }}>{children}</PreviewContext.Provider>;
}

/** For the preview's connector components only (src/components/admin-preview/preview). */
export function usePreview(): PreviewStore {
  const store = useContext(PreviewContext);
  if (!store) throw new Error("usePreview must be used inside AdminPreviewProvider");
  return store;
}
