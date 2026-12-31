import React from "react";
import {
    CheckCircle,
    XCircle,
    Lightbulb,
    Target,
    TrendingUp
} from "lucide-react";
function Result({ result }) {
    if (!result) {
        return null;
    }
    const {
        score,
        matchedSkills = [],
        missingSkills = [],
        suggestions = [],
        summary = ""
    } = result;
    return (
        <div className="result-section">
            <div className="result-heading">
                <div>
                    <span className="section-label">
                        ANALYSIS COMPLETE
                    </span>
                    <h2>Your Resume Analysis</h2>
                    <p>{summary}</p>
                </div>
                <TrendingUp size={30} />
            </div>
            <div className="score-card">
                <Target size={30} />
                <h3>{score}%</h3>
                <p>Keyword Match Score</p>
            </div>
            <div className="skills-grid">
                <div className="result-list matched-skills">
                    <h3>
                        <CheckCircle size={20} />
                        Matched Skills ({matchedSkills.length})
                    </h3>
                    {matchedSkills.length > 0 ? (
                        <ul>
                            {matchedSkills.map((skill, index) => (
                                <li key={index}>{skill}</li>
                            ))}
                        </ul>
                    ) : (
                        <p>No matching skills found.</p>
                    )}
                </div>

                <div className="result-list missing-skills">
                    <h3>
                        <XCircle size={20} />
                        Missing Skills ({missingSkills.length})
                    </h3>
                    {missingSkills.length > 0 ? (
                        <ul>
                            {missingSkills.map((skill, index) => (
                                <li key={index}>{skill}</li>
                            ))}
                        </ul>
                    ) : (
                        <p>No missing skills found.</p>
                    )}
                </div>
            </div>
           
            <div className="suggestions-card">
                <h3>
                    <Lightbulb size={22} />
                    Resume Improvement Suggestions
                </h3>
                {suggestions.length > 0 ? (
                    <ul>
                        {suggestions.map((suggestion, index) => (
                            <li key={index}>{suggestion}</li>
                        ))}
                    </ul>
                ) : (
                    <p>
                        Your resume matches the detected job requirements.
                    </p>
                )}
            </div>
            
            <p className="result-note">
                Note: This percentage represents keyword matching
                between your resume and the job description.
                It is not an official ATS score or a prediction
                of your hiring chances.
            </p>
        </div>
    );
}
export default Result;