/**
 * Application entry point: mounts React, wraps the tree with i18n and
 * global user notices, then loads global styles.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { UserNoticeProvider } from "@/components/feedback/UserNotice";
import { I18nProvider } from "@/i18n/I18nProvider";
import "./index.css";
import App from "./App";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error(
    "Root element #root was not found. Check index.html before running the app.",
  );
}

createRoot(rootElement).render(
  <StrictMode>
    <I18nProvider>
      <UserNoticeProvider>
        <App />
      </UserNoticeProvider>
    </I18nProvider>
  </StrictMode>,
);