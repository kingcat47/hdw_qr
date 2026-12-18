import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Header from "@/components/ui/header";

export default function RootLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
