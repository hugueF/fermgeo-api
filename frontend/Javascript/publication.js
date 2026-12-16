window.addEventListener("DOMContentLoaded", function () {
    setupButtons();

    const form = document.getElementById("form-annonce");
    if (form) {
        form.addEventListener("submit", publicationAnnonce);
    }
});

/* Setup event listeners for all buttons */
function setupButtons() {
    
    const messages = {
        "mon-compte": "Mon compte",
        "a-propos": "À propos",
        "a-propos1": "À propos",
        "english": "English",
        "a-propos-nous": "À propos de nous",
        "centre-d-aide": "Centre d'aide",
        "contactez-nous": "Contactez-nous"
    };

    for (const [id, nomPage] of Object.entries(messages)) {
        const bouton = document.getElementById(id);
        if (bouton) {
            bouton.addEventListener("click", function () {
                alert(`La page « ${nomPage} » sera bientôt disponible!`);
            });
        }
    }
}

/* Function to publish an announcement */
async function publicationAnnonce(event) {
    event.preventDefault();
    const annonce = {
        produit: document.getElementById("nom").value,
        quantite: Number(document.getElementById("quantite").value),
        prix: Number(document.getElementById("prix").value),
        ville: document.getElementById("ville").value,
        description: document.getElementById("description").value,
    };

    try {
        const response = await fetch("http://127.0.0.1:8000/annonces/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(annonce)
        });

        if (response.ok) {
            event.target.reset();
            alert("Annonce publiée avec succès !");
        } else {
            alert(`Erreur serveur (${response.status}) lors de la publication.`);
        }
    } catch (error) {
        console.error("Erreur réseau :", error);
        alert("Impossible de contacter le serveur. Vérifie que FastAPI est lancé.");
    }
}
