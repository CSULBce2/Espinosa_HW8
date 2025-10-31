const URL = "https://raw.githubusercontent.com/bpesquet/thejsway/master/resources/paintings.json";

fetch(URL)
  .then(response => response.json())
  .then(paintings => {
    const table = document.getElementById("paintings");
    paintings.forEach(p => {
      const row = document.createElement("tr");
      row.innerHTML = `<td>${p.name}</td><td>${p.year}</td><td>${p.artist}</td>`;
      table.appendChild(row);
    });
  })
  .catch(err => console.error("Could not fetch paintings:", err));