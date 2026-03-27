import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import App from "./App";
import './index.css'
import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";
import ErrorPage from "./pages/ErrorPage";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/country/:name",
        element: <CountryDetails />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
      {
  path: "/contact",
  element: <Contact />,
}
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);