import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type CursorVariant = 'default' | 'accent' | 'ring';

interface CursorState {
  label: string | null;
  variant: CursorVariant;
}

interface CursorContextValue extends CursorState {
  setCursor: (label: string | null, variant?: CursorVariant) => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextValue>({
  label: null,
  variant: 'default',
  setCursor: () => {},
  resetCursor: () => {},
});

export function CursorProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CursorState>({
    label: null,
    variant: 'default',
  });

  const setCursor = useCallback((label: string | null, variant: CursorVariant = 'accent') => {
    setState((prev) => {
      if (prev.label === label && prev.variant === variant) return prev;
      return { label, variant };
    });
  }, []);

  const resetCursor = useCallback(() => {
    setState((prev) => {
      if (prev.label === null && prev.variant === 'default') return prev;
      return { label: null, variant: 'default' };
    });
  }, []);

  const value = useMemo(
    () => ({
      label: state.label,
      variant: state.variant,
      setCursor,
      resetCursor,
    }),
    [state.label, state.variant, setCursor, resetCursor],
  );

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}

export function useCursor() {
  return useContext(CursorContext);
}

export function useCursorHandlers(label: string, variant: CursorVariant = 'accent') {
  const { setCursor, resetCursor } = useCursor();
  return {
    onMouseEnter: () => setCursor(label, variant),
    onMouseLeave: resetCursor,
  };
}
