// Bouton mode sombre : une seule interaction, avec les notions vues en cours
const bouton = document.querySelector("#bouton-theme");

function changerTheme() {
  document.body.classList.toggle("sombre");
  if (document.body.classList.contains("sombre") === true) {
    bouton.textContent = "Mode clair";
  } else {
    bouton.textContent = "Mode sombre";
  }
}

bouton.addEventListener("click", changerTheme);
