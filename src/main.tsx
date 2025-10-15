import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css"; // contains: @import "tailwindcss";
import { store } from "./app/store";
import App from "./app/App";

// --- Dev-only MSW (safe if you already set it up) ---------------------------
if (import.meta.env.DEV) {
    const { worker } = await import("./mocks/browser");
    await worker.start({
        serviceWorker: { url: "/mockServiceWorker.js" },
        onUnhandledRequest: "bypass",
    });
}

// --- Register core feature modules/plugins ----------------------------------
await import("@/modules/sales/plugin");

// --- Conditionally load vertical(s) based on URL ----------------------------
const url = new URL(window.location.href);
const vertical = url.searchParams.get("vertical");
if (vertical === "mobileRetail") {
    await import("@/verticals/mobileRetail/plugin");
}

// --- Render -----------------------------------------------------------------
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
        <Provider store={store}>
            <App />
        </Provider>
    </React.StrictMode>
);
