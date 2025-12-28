import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  const { resumeText } = req.body;
  if (!resumeText) return res.json({ error: "No resume text provided" });

  try {
    // Dummy AI analysis for demo; replace with real API if available
    const analysis = `Strengths:
- Good programming skills
- Experience in Node.js
Weaknesses:
- Limited frontend experience
- Needs more project exposure
Suggestions:
- Add frontend projects to resume
- Practice UI/UX`;

    res.json({ analysis });
  } catch (err) {
    res.json({ error: "AI analysis failed" });
  }
});

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));

