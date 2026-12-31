import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import UploadResume from "./components/uploadresume.jsx";
import JobDescription from "./components/jobdescription.jsx";
import Result from "./components/result.jsx";

import {
    Sparkles,
    ArrowRight,
    ShieldCheck,
    FileText,
    Target,
    Zap
} from "lucide-react";

function App() {
    const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
});
    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);

    localStorage.setItem("theme", darkMode ? "dark" : "light");

}, [darkMode]);

    const handleAnalyze = async () => {
        if (!file) {
            setError("Please upload your resume first.");
            return;
        }

        if (!jobDescription.trim()) {
            setError("Please enter a job description.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {
            const formData = new FormData();
            formData.append("resume", file);
            formData.append("jobDescription", jobDescription);

            const response = await fetch(
                "http://localhost:5000/api/analyze",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Analysis failed.");
            }

            setResult(data);

        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="app">
            <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

            <section className="hero" id="home">
                <div className="hero-content">
                    <div className="hero-badge">
                        AI-Powered Resume Analysis
                    </div>

                    <h1>
                        Make Your Resume
                        <span> Job-Ready</span>
                    </h1>

                    <p>
                        Analyze your resume against any job description.
                        Discover missing skills, identify matching
                        keywords, and improve your career opportunities.
                    </p>

                    <a href="#analyzer" className="hero-button">
                        Analyze My Resume
                        <ArrowRight size={18} />
                    </a>

                    <div className="hero-trust">
                        <span><ShieldCheck size={16} /> Private & Secure</span>
                        <span><FileText size={16} /> PDF Support</span>
                        <span><Zap size={16} /> Fast Analysis</span>
                    </div>
                </div>
            </section>

            <section className="analyzer-section" id="analyzer">
                <div className="section-heading">
                    <span className="section-label">ResumeWithPK</span>
                    <h2>Analyze Your Resume</h2>
                    <p>
                        Upload your resume and paste the job description
                        to get your analysis.
                    </p>
                </div>

                <div className="analyzer-container">
                    <div className="analyzer-card">
                        <h3>
                            <FileText size={20} />
                            Upload Your Resume
                        </h3>

                        <UploadResume file={file} setFile={setFile} />
                    </div>

                    <div className="analyzer-card">
                        <h3>
                            <Target size={20} />
                            Job Description
                        </h3>

                        <JobDescription
                            jobDescription={jobDescription}
                            setJobDescription={setJobDescription}
                        />
                    </div>
                </div>

                {error && (
                    <div className="error-message">{error}</div>
                )}

                <button
                    className="analyze-button"
                    onClick={handleAnalyze}
                    disabled={loading}
                >
                    {loading ? (
                        "Analyzing Resume..."
                    ) : (
                        <>
                            Analyze My Resume
                            <ArrowRight size={18} />
                        </>
                    )}
                </button>

                {result && <Result result={result} />}
            </section>

            <section className="features-section" id="features">
                <div className="section-heading">
                    <span className="section-label">FEATURES</span>
                    <h2>Why Use ResumeWithPK?</h2>
                </div>

                <div className="features-grid">
                    <div className="feature-card">
                        <FileText size={30} />
                        <h3>Resume Analysis</h3>
                        <p>
                            Extract and analyze important information
                            from your PDF resume.
                        </p>
                    </div>

                    <div className="feature-card">
                        <Target size={30} />
                        <h3>Skill Matching</h3>
                        <p>
                            Find which skills match the requirements
                            of your target job.
                        </p>
                    </div>

                    <div className="feature-card">
                        <Zap size={30} />
                        <h3>Instant Suggestions</h3>
                        <p>
                            Discover missing skills and ways to
                            improve your resume.
                        </p>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <h2>ResumeWithPK</h2>
                <p>Stand Out Today. Get Hired Tomorrow</p>
                <p className="footer-copy">
                    © 2026 Pankajyadav. All rights reserved.
                </p>
            </footer>
        </div>
    );
}

export default App;