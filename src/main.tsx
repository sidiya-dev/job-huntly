import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./i18n.ts";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/home/Home.tsx";
import Jobs from "./pages/jobs/Jobs.tsx";
import Companies from "./pages/companies/Companies.tsx";
import NotFound from "./pages/404/NotFound.tsx";

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        element: <Home />,
        index: true,
      },
      {
        path: "/jobs",
        element: <Jobs />,
      },
      {
        path: "/companies",
        element: <Companies />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
