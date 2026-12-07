// This file is for the JavaScript code of the homepage of the website. It is loaded when the page is loaded.
window.addEventListener("load", function () {
    setupButtons();
});

/*Setup event listeners for all buttons */
function setupButtons() {
  const aProposButton = document.getElementById("a-propos");
  const aProposButton1 = document.getElementById("a-propos1");
  const englishButton = document.getElementById("english");
  const aProposNousButton = document.getElementById("a-propos-nous");
  const centreDAideButton = document.getElementById("centre-d-aide");
  const contactezNousButton = document.getElementById("contactez-nous");
  const monCompteButton = document.getElementById("mon-compte");
    
    monCompteButton.addEventListener("click", function () {
        alert("La page « Mon compte » sera bientôt disponible!");
    });
    aProposButton.addEventListener("click", function () {
        alert("La page « À propos » sera bientôt disponible!");
    });
    englishButton.addEventListener("click", function () {
        alert("La page « English » sera bientôt disponible!");
    });
    aProposNousButton.addEventListener("click", function () {
        alert("La page « À propos de nous » sera bientôt disponible!");
    });
    centreDAideButton.addEventListener("click", function () {
        alert("La page « Centre d'aide » sera bientôt disponible!");
    });
    contactezNousButton.addEventListener("click", function () {
        alert("La page « Contactez-nous » sera bientôt disponible!");
    });
    aProposButton1.addEventListener("click", function () {
        alert("La page « À propos » sera bientôt disponible!");
    });
}
