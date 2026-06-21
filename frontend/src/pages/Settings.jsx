import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Settings as SettingsIcon,
  Moon, LogOut, Globe, Lock, Shield, ArrowLeft, Camera,
  ChevronDown, X, Sun
} from "lucide-react";
import "../styles/Settings.css";

const Settings = () => {
  const navigate = useNavigate();
  
  // App Theme from localStorage
  const [theme, setTheme] = useState(() => localStorage.getItem("appTheme") || "dark");
  useEffect(() => {
    localStorage.setItem("appTheme", theme);
  }, [theme]);
  const isDark = theme === "dark";

  // Auth User from localStorage
  const [userName, setUserName] = useState(() => localStorage.getItem("userName") || "User");
  const [email, setEmail] = useState(() => localStorage.getItem("userEmail") || `${userName.toLowerCase().replace(" ", "")}@example.com`);
  const initial = userName.charAt(0).toUpperCase();

  const userProfile = {
    name: userName,
    role: "PRO EXPLORER",
    email: email
  };

  return (
    <div className={`settings-container ${isDark ? 'dark-theme' : 'light-theme'}`}>
      
      {/* --- TOP NAVBAR --- */}
      <nav className="settings-top-navbar">
        <div className="nav-left">
          <button className="nav-icon-btn" onClick={() => navigate("/")} title="Back to Chat">
            <ArrowLeft size={24} />
          </button>
          <h2 className="nav-title">Settings</h2>
        </div>
        <div className="nav-right">
          <button className="nav-icon-btn" onClick={() => setTheme(isDark ? "light" : "dark")} title="Toggle Theme">
            {isDark ? <Sun size={22} /> : <Moon size={22} />}
          </button>
          <button className="nav-icon-btn nav-logout" onClick={() => {
            localStorage.removeItem("isLoggedIn");
            navigate("/login");
          }} title="Log Out">
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="settings-main">
        {/* Spacer for Top Navbar */}
        <div className="settings-top-spacer"></div>

        <div className="settings-content-wrapper">
          
          {/* SECTION: PROFILE */}
          <section className="settings-section">
            <div className="section-info">
              <h3>Profile</h3>
              <p>Manage your public identity and personal information across the intelligence network.</p>
            </div>
            <div className="section-card">
              <div className="profile-card-content">
                <div className="profile-avatar-group">
                  <div className="huge-avatar profile-circle-huge">
                    {initial}
                    <button className="avatar-edit-btn">
                      <Camera size={14} />
                    </button>
                  </div>
                  <div className="profile-details">
                    <h4>{userProfile.name}</h4>
                    <p>{userProfile.email}</p>
                  </div>
                </div>
                <button className="outline-btn">Edit Profile</button>
              </div>
            </div>
          </section>

          {/* SECTION: PREFERENCES */}
          <section className="settings-section">
            <div className="section-info">
              <h3>Preferences</h3>
              <p>Customize the interface to match your workflow and aesthetic taste.</p>
            </div>
            <div className="section-card list-card">
              <div className="list-item">
                <div className="item-left">
                  <Moon size={20} className="item-icon" />
                  <span>Dark / Light Mode</span>
                </div>
                <div className="item-right">
                  <div className={`theme-toggle ${isDark ? 'on' : 'off'}`} onClick={() => setTheme(isDark ? "light" : "dark")}>
                    <div className="toggle-thumb" />
                  </div>
                </div>
              </div>
              <div className="list-item">
                <div className="item-left">
                  <Globe size={20} className="item-icon" />
                  <span>Interface Language</span>
                </div>
                <div className="item-right">
                  <button className="dropdown-btn">
                    English (US)
                    <ChevronDown size={16} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION: SUBSCRIPTION */}
          <section className="settings-section">
            <div className="section-info">
              <h3>Subscription</h3>
              <p>Manage your access level and billing cycles for Crezia AI services.</p>
            </div>
            <div className="section-card subscription-card">
              <div className="subscription-left">
                <div className="plan-badge">ACTIVE PLAN</div>
                <h3 className="plan-title">Current Plan: Free</h3>
                <p className="plan-desc">You are using the standard intelligence model. Limit: 50 prompts/day.</p>
              </div>
              <div className="subscription-right">
                <button className="upgrade-btn" onClick={() => navigate("/pricing")}>
                  Upgrade to Pro
                </button>
              </div>
            </div>
          </section>

          {/* SECTION: SECURITY */}
          <section className="settings-section">
            <div className="section-info">
              <h3>Security</h3>
              <p>Protect your account and maintain data privacy with robust security tools.</p>
            </div>
            <div className="section-card list-card">
              <div className="list-item">
                <div className="item-left security-item">
                  <Lock size={20} className="item-icon" />
                  <div className="security-text">
                    <span className="security-title">Password</span>
                    <span className="security-sub">Last changed 3 months ago</span>
                  </div>
                </div>
                <div className="item-right">
                  <button className="text-action-btn">Change password</button>
                </div>
              </div>
              <div className="list-item disabled-item">
                <div className="item-left security-item">
                  <Shield size={20} className="item-icon" />
                  <div className="security-text">
                    <span className="security-title">Two-Factor Authentication</span>
                  </div>
                </div>
                <div className="item-right">
                  <div className="coming-soon-badge">COMING SOON</div>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
};

export default Settings;
