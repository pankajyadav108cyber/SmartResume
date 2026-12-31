const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdfParse = require("pdf-parse");

const analyzeResume = require("./analyzer");
const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());
const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (
            file.mimetype === "application/pdf" ||
            file.originalname.toLowerCase().endsWith(".pdf")
        ) {
            cb(null, true);
        } else {
            cb(new Error("Only PDF files are allowed."));
        }
    }
});
app.get("/", (req, res) => {
    res.send("SmartResume Backend is Running!");
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend is working successfully!"
    });
});
app.post("/api/analyze", upload.single("resume"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload your resume."
            });
        }
        const jobDescription = req.body.jobDescription;
        if (!jobDescription || !jobDescription.trim()) {
            return res.status(400).json({
                message: "Please enter a job description."
            });
        }
        const pdfData = await pdfParse(req.file.buffer);
        const resumeText = pdfData.text;
        if (!resumeText.trim()) {
            return res.status(400).json({
                message: "Could not extract text from this PDF."
            });
        }
        const result = analyzeResume(resumeText, jobDescription);
        res.json(result);

    } catch (error) {
        console.error("Analysis Error:", error);
        res.status(500).json({
            message: "Something went wrong while analyzing the resume."
        });
    }
});
app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        return res.status(400).json({
            message: "File upload failed. Maximum file size is 5 MB."
        });
    }
    res.status(400).json({
        message: error.message || "Something went wrong."
    });
});
app.listen(PORT, () => {
    console.log(`SmartResume backend running at http://localhost:${PORT}`);
});