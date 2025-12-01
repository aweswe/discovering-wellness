import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import "./index.css";
import ErrorBoundary from "./components/ErrorBoundary";

import * as ReactHelmetAsync from 'react-helmet-async';
const HelmetProvider = (ReactHelmetAsync as any).HelmetProvider || (ReactHelmetAsync as any).default?.HelmetProvider;

export function render(url: string) {
    const helmetContext: any = {};

    const appHtml = renderToString(
        <HelmetProvider context={helmetContext}>
            <StaticRouter location={url}>
                <ErrorBoundary>
                    <App />
                </ErrorBoundary>
            </StaticRouter>
        </HelmetProvider>
    );

    const { helmet } = helmetContext;
    return { appHtml, helmet };
}
