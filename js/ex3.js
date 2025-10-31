const myTrip = {
  name: "Chris",
  countries: [
    { name: "Japan", year: 2023 },
    { name: "Italy", year: 2022 },
    { name: "Mexico", year: 2021 }
  ]
};

const sendBtn = document.getElementById("sendBtn");
const message = document.createElement("p");
sendBtn.after(message);

sendBtn.addEventListener("click", () => {
  fetch("https://thejsway-server.herokuapp.com/api/countries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(myTrip)
  })
    .then(async res => {
      const text = await res.text(); // handle plain text or JSON
      console.log("Server raw response:", text);
      message.textContent = "Data sent! Check console for details.";
    })
    .catch(error => {
      console.error("POST error:", error);
      message.textContent = "Could not send data (see console).";
    });
});
