document.getElementById("check").addEventListener("click", () => {
  const username = document.getElementById("user").value.trim();
  if (!username) return;

  fetch(`https://api.github.com/users/${username}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("avatar").innerHTML =
        `<img src="${data.avatar_url}" width="150" alt="User avatar">`;

      const t = document.getElementById("profile");
      t.innerHTML = `<tr><th>Name</th><th>Blog</th><th>Created At</th></tr>
        <tr>
          <td>${data.name || "N/A"}</td>
          <td><a href="${data.blog}" target="_blank">${data.blog || ""}</a></td>
          <td>${new Date(data.created_at).toLocaleDateString()}</td>
        </tr>`;
    })
    .catch(err => console.error("GitHub API error:", err));
});