// dark mode button
const button = document.getElementById("themeBtn");

button.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    button.textContent = "Light mode";
  } else {
    button.textContent = "Dark mode";
  }
});

// projects list
const projects = [
  "My portfolio website",
  "Chord recognition website(coming soon)",
  "Digital mailbox (coming soon)"
];

const box = document.getElementById("projects");

for (let i = 0; i < projects.length; i++) {
  const note = document.createElement("p");
  note.textContent = projects[i]; // a new name on each round
  box.appendChild(note);
  note.classList.add("card");
}