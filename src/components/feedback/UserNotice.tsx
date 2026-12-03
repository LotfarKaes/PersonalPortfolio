/**
 * Global user feedback: short on-screen toasts plus an aria-live region
 * for screen readers (copy email, language change, and similar actions).
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

const NOTICE_DURATION_MS = 3200;

type UserNoticeContextValue = {
  /** Show a friendly message to the visitor (visible + announced). */
  showNotice: (message: string) => void;
};

const UserNoticeContext = createContext<UserNoticeContextValue | null>(null);

export function UserNoticeProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const showNotice = useCallback(
    (nextMessage: string) => {
      clearHideTimer();
      setMessage(nextMessage);
      setVisible(true);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
        hideTimerRef.current = null;
      }, NOTICE_DURATION_MS);
    },
    [clearHideTimer],
  );

  useEffect(() => () => clearHideTimer(), [clearHideTimer]);

  const value = useMemo(() => ({ showNotice }), [showNotice]);

  return (
    <UserNoticeContext.Provider value={value}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={cn("user-notice", visible && "user-notice--show")}
      >
        {message}
      </div>
    </UserNoticeContext.Provider>
  );
}

export function useUserNotice(): UserNoticeContextValue {
  const ctx = useContext(UserNoticeContext);
  if (!ctx) {
    throw new Error("useUserNotice must be used inside <UserNoticeProvider>");
  }
  return ctx;
}