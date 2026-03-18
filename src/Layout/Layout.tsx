import React from "react";
import { Outlet } from "react-router-dom";
import { Header } from "../components/Header";

export const Layout: React.FC = () => {
  return (
    <>
      <Header />
      
      <div style={{ marginTop: "20px", padding: "20px" }}>
        <Outlet />
      </div>
    </>
  );
};