const candidate = JSON.parse(localStorage.getItem("candidate"));
const project = JSON.parse(localStorage.getItem("project"));

const score =
  candidate.python * project.pWeight +
  candidate.ml * project.mWeight +
  candidate.web * project.wWeight;

document.getElementById("score").innerText =
  "Match Score: " + score.toFixed(2);

document.getElementById("explanation").innerText =
  "Score is based on weighted skill matching for transparency.";