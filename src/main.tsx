import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { Layout } from "./components/Layout";
import { AlbumPage } from "./pages/AlbumPage";
import { EntryPage } from "./pages/EntryPage";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { PopularPage } from "./pages/PopularPage";
import "./index.css";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/album/:albumId", element: <AlbumPage /> },
      { path: "/album/:albumId/:entryId", element: <EntryPage /> },
      { path: "/popular/:id", element: <PopularPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
], { basename: import.meta.env.BASE_URL.replace(/\/$/, "") || "/" });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
