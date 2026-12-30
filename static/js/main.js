document.getElementById("nummer").textContent = String(4000 + Math.floor(Math.random() * 6000));
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const az = "SA-" + Date.now().toString(36).toUpperCase().slice(-6);
  const out = document.getElementById("antwort");
  out.textContent = "Aktenzeichen " + az + " (Satire): Ihr Anliegen zum Thema „" +
    document.getElementById("thema").value +
    "“ wurde sorgfältig gestempelt. Es wurde nicht übermittelt.";
  out.hidden = false;
});
