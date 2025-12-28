const analyzeBtn = document.getElementById("analyzeBtn");
const resumeInput = document.getElementById("resumeInput");
const outputDiv = document.getElementById("output");

analyzeBtn.addEventListener("click", async () => {
  const resumeText = resumeInput.value.trim();
  if (!resumeText) {
    outputDiv.innerHTML = "<span style='color:red;'>Please paste your resume first!</span>";
    return;
  }

  outputDiv.innerHTML = `<div class="loader">Analyzing...</div>`;

  try {
    const response = await fetch("http://localhost:5000/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resumeText }),
    });

    const data = await response.json();

    if (data.error) {
      outputDiv.innerHTML = `<span style='color:red;'>${data.error}</span>`;
      return;
    }

    const sections = ["Strengths:", "Weaknesses:", "Suggestions:"];
    const colors = ["green", "red", "blue"];
    let outputHTML = "";

    sections.forEach((section, i) => {
      const regex = new RegExp(`${section}([\\s\\S]*?)(?=(Strengths:|Weaknesses:|Suggestions:|$))`, "i");
      const match = data.analysis.match(regex);
      if (match) {
        outputHTML += `<div class="card ${colors[i]}"><h3>${section}</h3>${match[1].trim().replace(/\n/g, "<br>")}</div>`;
      }
    });

    outputDiv.innerHTML = outputHTML;

  } catch (err) {
    outputDiv.innerHTML = "<span style='color:red;'>Error connecting to backend</span>";
  }
});




