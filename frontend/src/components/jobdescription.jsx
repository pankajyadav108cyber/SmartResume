import React from "react";
import { ClipboardList, FileText } from "lucide-react";

function JobDescription({ jobDescription, setJobDescription }) {
    const handleChange = (event) => {
        setJobDescription(event.target.value);
    };
    const handleClear = () => {
        setJobDescription("");
    };

    return (
        <div className="job-description-container">

            <div className="job-description-header">
                <ClipboardList size={25} />
                <span>Enter Job Description</span>
            </div>

            <textarea
                className="job-textarea"
                placeholder="Paste the job description here...

            Example:
            We are looking for a Frontend Developer.
            Required Skills:
            - HTML
            - CSS
            - JavaScript
            - React
            - Git
            - Responsive Web Design

            Experience with REST APIs is a plus."
                value={jobDescription}
                onChange={handleChange}
            />

            <div className="job-description-footer">

                <span>
                    <FileText size={15} />
                    {jobDescription.length} characters
                </span>

                <button
                    type="button"
                    onClick={handleClear}
                    disabled={!jobDescription}
                >
                    Clear Text
                </button>

            </div>

        </div>
    );
}

export default JobDescription;