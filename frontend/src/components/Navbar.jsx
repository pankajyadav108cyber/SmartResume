import React from "react";
import { Sparkles, Sun, Moon } from "lucide-react";

function Navbar({ darkMode, setDarkMode }) {
    return (
        <nav className="navbar">

            <button
                onClick={() => setDarkMode(!darkMode)}
                className="theme-toggle"
            >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="logo">
                ResumeWithPK
            </div>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#analyzer">Analyzer</a>
                <a href="#features">Features</a>
                <a href="#analyzer" className="nav-button">
                    Get Started
                </a>
            </div>

        </nav>
    );
}
export default Navbar;