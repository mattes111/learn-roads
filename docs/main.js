let firstLogIn = localStorage.getItem("firstLogIn");

if (!firstLogIn) {
  localStorage.setItem("firstLogIn", "true");
  window.location.href = "firstLogIn/firstLogIn.html";
}
