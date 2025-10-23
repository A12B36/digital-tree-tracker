// Store trees in localStorage
function getTrees() {
  return JSON.parse(localStorage.getItem("trees")) || [];
}

function saveTrees(trees) {
  localStorage.setItem("trees", JSON.stringify(trees));
}

// Add Tree button
document.getElementById("addTreeBtn").addEventListener("click", () => {
  const species = document.getElementById("species").value.trim();
  const date = document.getElementById("date").value;
  const userId = document.getElementById("userId").value.trim();

  if (!species || !date || !userId) {
    alert("Please fill all fields!");
    return;
  }

  const trees = getTrees();
  trees.push({ species, date, userId });
  saveTrees(trees);

  alert("🌳 Tree added successfully!");
  document.getElementById("species").value = "";
  document.getElementById("date").value = "";
  document.getElementById("userId").value = "";
});

// View Trees button
document.getElementById("viewTreesBtn").addEventListener("click", () => {
  const treeList = document.getElementById("treeList");
  const trees = getTrees();

  if (trees.length === 0) {
    treeList.innerHTML = "<p>No trees added yet.</p>";
    return;
  }

  let html = "<ul>";
  trees.forEach((t, i) => {
    html += `<li>${i + 1}. ${t.species} (Planted by ${t.userId} on ${t.date})</li>`;
  });
  html += "</ul>";

  treeList.innerHTML = html;
});

// Generate Report button
document.getElementById("generateReportBtn").addEventListener("click", () => {
  const trees = getTrees();
  const report = document.getElementById("report");

  if (trees.length === 0) {
    report.textContent = "No data available to generate report.";
    return;
  }

  const total = trees.length;
  report.textContent = `✅ Total Trees Planted: ${total}. Keep growing green! 🌱`;
});
