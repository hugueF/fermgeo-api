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

/* Fonction utilitaire pour convertir l'adresse en lat et long */
async function obtenirCoordonnees(adresse, ville, codePostal) {
    // Assure-toi que ces 3 lignes sont exactement comme ceci dans publication.js :
    const domaine = "nominatim.openstreetmap.org";
    const chemin = "/search?format=json&limit=1&q=";
    const urlBase = "https://" + domaine + chemin;

    const requeteComplete = `${adresse}, ${ville}, ${codePostal}, Canada`;

    try {
        const reponse = await fetch(urlBase + encodeURIComponent(requeteComplete), {
            headers: { "Accept-Language": "fr" }
        });
        const donnees = await reponse.json();

        if (donnees.length > 0) {
            return {
                lat: parseFloat(donnees[0].lat),
                long: parseFloat(donnees[0].lon)
            };
        }

        // Plan B : Ville + Code postal
        const requeteSecours = `${ville}, ${codePostal}, Canada`;
        const reponseSecours = await fetch(urlBase + encodeURIComponent(requeteSecours), {
            headers: { "Accept-Language": "fr" }
        });
        const donneesSecours = await reponseSecours.json();

        if (donneesSecours.length > 0) {
            return {
                lat: parseFloat(donneesSecours[0].lat),
                long: parseFloat(donneesSecours[0].lon)
            };
        }
    } catch (erreur) {
        console.error("Erreur lors de la géolocalisation :", erreur);
    }

    return { lat: null, long: null };
}

/* Function to publish an announcement */
async function publicationAnnonce(event) {
    event.preventDefault();

    const adresse = document.getElementById("adresse").value;
    const ville = document.getElementById("ville").value;
    const codePostal = document.getElementById("code-postal").value;

    // Récupération automatique de lat et long avant de construire l'objet
    const coords = await obtenirCoordonnees(adresse, ville, codePostal);

    const annonce = {
        produit: document.getElementById("nom").value,
        quantite: Number(document.getElementById("quantite").value),
        prix: Number(document.getElementById("prix").value),
        description: document.getElementById("description").value,
        ville: ville,
        adresse: adresse,
        code_postal: codePostal,
        contact: document.getElementById("contact").value,
        lat:coords.lat,
        long: coords.long
        
    };

    try {
            const response = await fetch("/annonces/", {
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
