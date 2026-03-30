import React from "react";
import { Bell, UserCircle2 } from "lucide-react";

function SigmaLogo() {
  return (
    <div className="logo-wrap">
      <div className="logo-icon">
        <div className="logo-grid">
          <div className="logo-square" />
          <div className="logo-square" />
          <div className="logo-rect" />
        </div>
      </div>
      <span className="logo-text">Sigma</span>
    </div>
  );
}

function Header({ userName }) {
  return (
    <header className="header">
      <SigmaLogo />

      <div className="header-actions">
        <button className="home-btn">Inicio</button>
        <Bell size={24} />
        <div className="account">
          <UserCircle2 size={32} />
          <span>{userName}</span>
        </div>
      </div>
    </header>
  );
}

export default Header;