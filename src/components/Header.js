import React, { useState, useEffect } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("light");
  };

  useEffect(() => {
    document.body.classList.toggle("light", !darkMode);
  }, [darkMode]);

  return (
    <>
      {/* THEME TOGGLE */}
      <button className="theme-toggle" onClick={toggleDarkMode}>
        {darkMode ? "☀️" : "🌙"}
      </button>

      <header className="header">
        <div className="container">
          <div className="header-inner">
            <h2 className="logo" onClick={() => scrollToSection("home")}>
              LOSANTA
            </h2>

            <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
              <a onClick={() => scrollToSection("home")}>🏠</a>
              <a onClick={() => scrollToSection("about")}>👤</a>
              <a onClick={() => scrollToSection("projects")}>💻</a>
              <a onClick={() => scrollToSection("contact")}>💬</a>
            </nav>

            <div
              className={`menu-toggle ${isMenuOpen ? "active" : ""}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>

        <style jsx>{`
          .header {
            position: fixed;
            top: 20px;
            left: 0;
            width: 100%;
            z-index: 1000;
            padding: 0 20px;
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
          }

          .header-inner {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border-radius: 20px;
            padding: 16px 28px;
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
            position: relative;
          }

          .logo {
            font-size: 1.8rem;
            font-weight: 800;
            background: linear-gradient(90deg, #38bdf8, #8b5cf6, #22d3ee);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            cursor: pointer;
            letter-spacing: 1px;
          }

          .nav {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            display: flex;
            gap: 1rem;
          }

          .nav a {
            font-size: 1.4rem;
            color: #e2e8f0;
            padding: 0.7rem;
            border-radius: 14px;
            transition: all 0.3s ease;
            width: 48px;
            height: 48px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid transparent;
          }

          .nav a:hover {
            background: rgba(56, 189, 248, 0.12);
            border: 1px solid rgba(56, 189, 248, 0.25);
            transform: translateY(-3px) scale(1.05);
            box-shadow: 0 0 20px rgba(56, 189, 248, 0.18);
          }

          .theme-toggle {
            position: fixed;
            top: 22px;
            right: 25px;
            z-index: 1100;
            width: 50px;
            height: 50px;
            border: none;
            border-radius: 50%;
            font-size: 1.3rem;
            cursor: pointer;
            background: rgba(255, 255, 255, 0.08);
            color: white;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.12);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
            transition: all 0.3s ease;
          }

          .theme-toggle:hover {
            transform: scale(1.08) rotate(8deg);
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.25);
          }

          .menu-toggle {
            display: none;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
          }

          .menu-toggle span {
            width: 28px;
            height: 3px;
            border-radius: 10px;
            background: linear-gradient(90deg, #38bdf8, #8b5cf6);
            transition: 0.3s ease;
          }

          .menu-toggle.active span:nth-child(1) {
            transform: rotate(45deg) translateY(11px);
          }

          .menu-toggle.active span:nth-child(2) {
            opacity: 0;
          }

          .menu-toggle.active span:nth-child(3) {
            transform: rotate(-45deg) translateY(-11px);
          }

          @media (max-width: 768px) {
            .header {
              top: 15px;
              padding: 0 14px;
            }

            .header-inner {
              padding: 14px 18px;
            }

            .nav {
              position: fixed;
              top: 95px;
              left: 50%;
              transform: translateX(-50%) translateY(-20px);
              width: calc(100% - 30px);
              max-width: 400px;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              gap: 1.5rem;
              background: rgba(15, 23, 42, 0.95);
              backdrop-filter: blur(16px);
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 24px;
              padding: 2rem 1rem;
              opacity: 0;
              visibility: hidden;
              transition: all 0.35s ease;
              box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
            }

            .nav-open {
              transform: translateX(-50%) translateY(0);
              opacity: 1;
              visibility: visible;
            }

            .nav a {
              font-size: 2rem;
              width: 65px;
              height: 65px;
              border-radius: 18px;
            }

            .menu-toggle {
              display: flex;
            }
          }
        `}</style>
      </header>
    </>
  );
};

export default Header;