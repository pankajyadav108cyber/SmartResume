import React from "react";
import {
    Upload,
    FileText,
    X,
    CheckCircle
} from "lucide-react";
function UploadResume({ file, setFile }) {
    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];
        if (!selectedFile) {
            return;
        }
        if (
            selectedFile.type !== "application/pdf" &&
            !selectedFile.name.toLowerCase().endsWith(".pdf")
        ) {
            alert("Please upload a PDF file only.");
            event.target.value = "";
            return;
        }
        if (selectedFile.size > 5 * 1024 * 1024) {
            alert("File size must be less than 5 MB.");
            event.target.value = "";
            return;
        }
        setFile(selectedFile);
    };
    const handleRemoveFile = () => {
        setFile(null);
        const input = document.getElementById("resume-upload");

        if (input) {
            input.value = "";
        }
    };
    return (
        <div className="upload-box">
            {!file ? (
                <>
                    <div className="upload-icon">
                        <Upload size={40} />
                    </div>
                    <h3>Upload Your Resume</h3>
                    <p>
                        Drag and drop your resume or select a PDF file.
                    </p>
                    <label
                        htmlFor="resume-upload"
                        className="upload-button"
                    >
                        Choose PDF File
                    </label>

                    <input
                        id="resume-upload"
                        type="file"
                        accept=".pdf,application/pdf"
                        onChange={handleFileChange}
                    />
                    <p>Maximum file size: 5 MB</p>
                </>
            ) : (
                <div className="selected-file">
                    <FileText size={30} />
                    <h3>Resume Selected</h3>
                    <p>{file.name}</p>
                    <p>
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                    <div>
                        <CheckCircle size={18} />
                        File ready for analysis
                    </div>
                    <button
                        className="remove-file"
                        onClick={handleRemoveFile}
                        type="button"
                    >
                        <X size={16} />
                        Remove File
                    </button>
                </div>
            )}
        </div>
    );
}
export default UploadResume;