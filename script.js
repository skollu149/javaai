// this grabs the buttons and text we want to change
const themeToggle = document.getElementById("themeToggle");
const toggleNotes = document.getElementById("toggleNotes");
const jsMessage = document.getElementById("jsMessage");
const statusLine = document.getElementById("statusLine");
const layoutNotes = document.querySelector("aside");
const navLinks = document.querySelectorAll("nav a");

// this button changes the accent colors on the page
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("accented");

  if (document.body.classList.contains("accented")) {
    themeToggle.textContent = "Reset Accent";
    jsMessage.textContent = "JavaScript changed the colors on the page.";
    statusLine.textContent = "Accent mode is on.";
  } else {
    themeToggle.textContent = "Toggle Accent";
    jsMessage.textContent = "JavaScript can change text, colors, and page behavior.";
    statusLine.textContent = "JavaScript demo is ready.";
  }
});

// this button hides or shows the sidebar notes
toggleNotes.addEventListener("click", () => {
  layoutNotes.classList.toggle("hidden");

  if (layoutNotes.classList.contains("hidden")) {
    toggleNotes.textContent = "Show Layout Notes";
    statusLine.textContent = "Sidebar notes are hidden.";
  } else {
    toggleNotes.textContent = "Hide Layout Notes";
    statusLine.textContent = "Sidebar notes are visible again.";
  }
});

// this updates the status line when a nav link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    statusLine.textContent = `Jumped to ${link.textContent}.`;
  });
});
