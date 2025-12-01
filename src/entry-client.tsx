import { hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import ErrorBoundary from "./components/ErrorBoundary";
import { BrowserRouter } from "react-router-dom";

import * as ReactHelmetAsync from 'react-helmet-async';
const HelmetProvider = (ReactHelmetAsync as any).HelmetProvider || (ReactHelmetAsync as any).default?.HelmetProvider;

hydrateRoot(
    document.getElementById("root")!,
    <HelmetProvider>
        <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
            <ErrorBoundary>
                <App />
            </ErrorBoundary>
        </BrowserRouter>
    </HelmetProvider>
);
