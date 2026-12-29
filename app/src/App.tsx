import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { routesV2 } from "routes";
import * as Sentry from "@sentry/react";

declare global {
  namespace globalThis {
    var globalUnhandledRejectionHandlers: Set<(event: PromiseRejectionEvent) => void>;
  }
}

/** Vite BASE_URL is "/" or "/aviad-interceptor/" — React Router basename has no trailing slash (except root). */
const routerBasename =
  import.meta.env.BASE_URL === "/" ? "/" : String(import.meta.env.BASE_URL).replace(/\/$/, "");

/** Common things which do not depend on routes for App **/
const App = () => {
  const router = Sentry.wrapCreateBrowserRouterV7(createBrowserRouter)(routesV2, {
    basename: routerBasename,
  });

  return <RouterProvider router={router} />;
};

export default App;
