const loginForm = document.querySelector("#loginForm");
const logoutButton = document.querySelector("#logoutButton");

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = "dashboard.html";
  });
}

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    window.location.href = "login.html";
  });
}
