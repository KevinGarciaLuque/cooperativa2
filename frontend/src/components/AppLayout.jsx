import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import EtiquetasTablas from "./EtiquetasTablas";
import { Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

export default function AppLayout() {
  const { user, logout } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 992);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 992);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!isDesktop) setSidebarCollapsed(false); // Siempre expandida en mobile
  }, [isDesktop]);

  return (
    <div style={{ minHeight: "100vh", background: "#f9f7ef" }}>
      <Navbar user={user} onLogout={logout} />
      <EtiquetasTablas />
      {user && (
        <Sidebar
          collapsed={sidebarCollapsed}
          onCollapseChange={setSidebarCollapsed}
        />
      )}
      <main
        className={user && user.rol !== "Socio" ? "con-barra-inferior" : undefined}
        style={{
          marginLeft: user && isDesktop ? (sidebarCollapsed ? 70 : 240) : 0,
          paddingTop: "calc(62px + var(--safe-top))",
          paddingBottom: "var(--safe-bottom)",
          transition: "margin 0.25s cubic-bezier(.39,1,.32,1)",
          minHeight: "100vh",
        }}
      >
        <div className="container-fluid py-3">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
