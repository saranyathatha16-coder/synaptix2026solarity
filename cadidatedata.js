function saveCandidate() {
  const candidate = {
    python: document.getElementById("python").value,
    ml: document.getElementById("ml").value,
    web: document.getElementById("web").value
  };

  localStorage.setItem("candidate", JSON.stringify(candidate));
  alert("Profile saved!");
}