const skillsList = [
    "javascript",
    "python",
    "java",
    "c++",
    "html",
    "css",
    "react",
    "node.js",
    "express",
    "mongodb",
    "mysql",
    "sql",
    "git",
    "github",
    "docker",
    "aws",
    "linux",
    "cybersecurity",
    "networking",
    "machine learning",
    "data analysis",
    "problem solving",
    "communication",
    "teamwork",
    "rest api"
];
function findSkills(text) {
    const lowerText = text.toLowerCase();

    return skillsList.filter(skill => {
        const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const regex = new RegExp(
            `(^|[^a-z0-9])${escapedSkill}([^a-z0-9]|$)`,
            "i"
        );

        return regex.test(lowerText);
    });
}
function analyzeResume(resumeText, jobDescription) {
    const resumeSkills = findSkills(resumeText);
    const requiredSkills = findSkills(jobDescription);
    const matchedSkills = requiredSkills.filter(skill =>
        resumeSkills.includes(skill)
    );
    const missingSkills = requiredSkills.filter(skill =>
        !resumeSkills.includes(skill)
    );
    const score = requiredSkills.length > 0
        ? Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
        )
        : 0;
    const suggestions = [];
    if (missingSkills.length > 0) {
        suggestions.push(
            `Consider developing these skills: ${missingSkills.join(", ")}.`
        );
    }
    if (resumeSkills.length < 3) {
        suggestions.push(
            "Add more relevant technical skills to your resume."
        );
    }
    suggestions.push(
        "Include practical projects that demonstrate your skills."
    );
    suggestions.push(
        "Add measurable achievements and relevant experience."
    );
    suggestions.push(
        "Keep your resume clear, organized, and easy to read."
    );
    let summary = "";
    if (score >= 70) {
        summary = "Your resume has a strong keyword match with this job description.";
    } else if (score >= 40) {
        summary = "Your resume has a moderate keyword match. Consider improving the missing skills.";
    } else {
        summary = "Your resume has a low keyword match. Review the required skills and improve your resume.";
    }
    return {
        score,
        matchedSkills,
        missingSkills,
        suggestions,
        summary
    };
}
module.exports = analyzeResume;