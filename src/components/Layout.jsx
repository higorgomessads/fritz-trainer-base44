import { Outlet, useLocation } from "@tanstack/react-router";
import Header from "./Header";
import Footer from "./Footer";

// Telas de acesso são full screen: sem cabeçalho nem rodapé do site.
const AUTH_PATHS = ["/login", "/register", "/forgot-password", "/reset-password", "/mfa"];

export default function Layout() {
  const { pathname } = useLocation();
  if (AUTH_PATHS.includes(pathname)) return <Outlet />;

  return (
    <div className="bg-background text-foreground min-h-screen">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}