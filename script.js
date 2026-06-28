const form = document.getElementById("registerForm");
const successMessage = document.getElementById("successMessage");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    form.classList.add("hidden");
    successMessage.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
