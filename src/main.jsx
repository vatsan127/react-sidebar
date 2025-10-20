import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import DefaultLayout from "./layout/DefaultLayout";
import FilesPage from "./pages/FilesPage";
import EventsPage from "./pages/EventsPage";
import VaultPage from "./pages/VaultPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <DefaultLayout />,
    errorElement: <div>404 Not Found</div>,
  },
  {
    path: "/namespace/:namespaceName", // :namespaceName is the dynamic part
    element: <DefaultLayout />, // This component renders common UI + an <Outlet />
    errorElement: <div>Namespace Error</div>,
    children: [
      // {
      //   index: true, // Matches /namespace/:namespaceName exactly
      //   element: <NamespaceDashboard />, // Renders a default/overview page
      // },
      {
        path: "files",
        element: <FilesPage />,
      },
      {
        path: "events",
        element: <EventsPage />,
      },
      {
        path: "vault",
        element: <VaultPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
