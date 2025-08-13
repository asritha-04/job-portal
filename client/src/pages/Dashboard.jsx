// pages/Dashboard.jsx
import React from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { FaPlus, FaBriefcase, FaClipboardList } from "react-icons/fa";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const location = useLocation();

  const navItems = [
    { to: "add-job", label: "Add Job", icon: <FaPlus /> },
    { to: "jobs", label: "Manage Jobs", icon: <FaBriefcase /> },
    { to: "applications", label: "View Applications", icon: <FaClipboardList /> },
  ];

  return (
    <>
      <Navbar />
      <div
        style={{
          display: "flex",
          height: "calc(100vh - 64px)", // assuming Navbar height is ~64px
          fontFamily: "Arial, sans-serif",
          overflow: "hidden", // prevent whole page scrolling
        }}
      >
        {/* Sidebar */}
        <aside
          style={{
            width: "240px",
            padding: "2rem 1rem",
            background: "linear-gradient(180deg, #4f46e5, #3b82f6)",
            color: "#fff",
            boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
            flexShrink: 0,
          }}
        >
          <h2
            style={{
              marginBottom: "2rem",
              fontSize: "1.5rem",
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            Dashboard
          </h2>
          <nav>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {navItems.map((item) => (
                <li key={item.to} style={{ marginBottom: "1rem" }}>
                  <Link
                    to={item.to}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      padding: "0.75rem 1rem",
                      borderRadius: "8px",
                      color: "#fff",
                      textDecoration: "none",
                      background: location.pathname.includes(item.to)
                        ? "rgba(255,255,255,0.2)"
                        : "transparent",
                      transition: "background 0.3s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.background = "rgba(255,255,255,0.2)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.background = location.pathname.includes(item.to)
                        ? "rgba(255,255,255,0.2)"
                        : "transparent")
                    }
                  >
                    <span style={{ marginRight: "10px", fontSize: "1.2rem" }}>
                      {item.icon}
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main
          style={{
            flex: 1,
            background: "#f9fafb",
            padding: "2rem",
            overflowY: "auto", // scroll only main content if needed
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "2rem",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
              minHeight: "100%",
            }}
          >
            <Outlet />
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;
