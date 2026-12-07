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

/* Function to publish an announcement. It is called when the form is submitted. */
async function publicationAnnonce(event) {
    event.preventDefault(); // Prevents the default behavior of the form (page reload) when submitted

    console.log("Étape 1"); // Logs a message to the console to indicate that the publicationAnnonce function has been called
    // Retrieves the values of the form fields and stores them in an annonce object.
    const annonce = {
        produits: document.getElementById("nom").value,
        quantite: Number(document.getElementById("quantite").value),
        prix: Number(document.getElementById("prix").value),
        ville: document.getElementById("ville").value,
        description: document.getElementById("description").value,
    };

    console.log("Étape 2", annonce);
    // Sends a POST request to the FastAPI API to publish the announcement.
    const response = await fetch("http://127.0.0.1:8000/annonces", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(annonce)
    });
    console.log("Étape 3", response);

    // Checks if the API response is correct (HTTP 200) and displays an appropriate message to the user.
    if (response.status === 200) {
        const form = document.getElementById("form-annonce");
        console.log(form);
        form.reset();
        alert("Annonce publiée avec succès !");
    } else {
        alert("Erreur lors de la publication de l'annonce.");
    }

    console.log("Étape 4", response.status);
}

//calls the function to publish the announcement when the form is submitted
const form = document.getElementById("form-annonce");

form.addEventListener("submit", publicationAnnonce);