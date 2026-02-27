function saveProject() {
  const project = {
    pWeight: document.getElementById("pWeight").value,
    mWeight: document.getElementById("mWeight").value,
    wWeight: document.getElementById("wWeight").value
  };

  localStorage.setItem("project", JSON.stringify(project));
  alert("Project saved!");
}