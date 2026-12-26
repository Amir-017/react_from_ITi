import ReactDOM from "react-dom/client";
import { StrictMode } from "react";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App";

import MainLayout from "./layouts/MainLayout";
import errorPage from "./pages/ErrorPage";
import ErrorPage from "./pages/ErrorPage";
import { ProductGraphql } from "./pages/ProductGraphql";

let router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: "/home",
        lazy: () => import("./pages/Home"),
      },
      {
        path: "/users",
        lazy: () => import("./pages/Users"),
      },
       {
        path: "/productGraphql",
        Component: ProductGraphql,
      },
    ],
  },
  {
    path: "*",
    Component: ErrorPage,
  },
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  // <StrictMode>
    <RouterProvider router={router} />
  // </StrictMode>,
);
