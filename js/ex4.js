document.getElementById("travelForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const table = document.getElementById("output");
  table.innerHTML = "<tr><th>Key</th><th>Value</th></tr>";

  for (let [key, value] of formData.entries()) {
    table.innerHTML += `<tr><td>${key}</td><td>${value}</td></tr>`;
  }
});