import { createBrowserRouter, Navigate } from "react-router-dom";

import { Brief, Compare, Conclusion, Criteria, Deck, LoginPage, Research } from "@/pages";
import { RootLayout } from "@/components/layout";

const Router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", element: <Brief /> },
      { path: "/method", element: <Navigate to="/criteria" replace /> },
      { path: "/deck", element: <Deck /> },
      { path: "/criteria", element: <Criteria /> },
      { path: "/research", element: <Research /> },
      { path: "/compare", element: <Compare /> },
      { path: "/result", element: <Conclusion /> },
    ],
  },
  {
    path: "/auth/login",
    element: <LoginPage />,
  },
]);

export default Router;
