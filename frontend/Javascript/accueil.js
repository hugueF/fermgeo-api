/* global L */
window.addEventListener("DOMContentLoaded", function () {
    setupButtons();
    chargerAnnonces();
    chargerCarteAnnonces();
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
        "contactez-nous": "Contactez-nous",
        "s-inscrire": "S'inscrire",
        "s-connecter": "Se connecter",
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

async function chargerAnnonces(event) {

    // Code pour charger les annonces
    try {
        const response = await fetch("/annonces/"); //permet de récupérer les données de l'API FastAPI.

        if (!response.ok) { // Vérifie si la réponse est correcte (code HTTP 200)
            throw new Error(`Erreur HTTP : ${response.status}`); // Si la réponse n'est pas correcte, une erreur est levée avec le code HTTP de la réponse pour faciliter le débogage.
        }

        const annonces = await response.json(); // Convertit la réponse en JSON pour obtenir les données des annonces

        console.log(annonces); // Affiche les données des annonces dans la console pour le débogage

        const annonceContainer = document.getElementById("annonce-bloc"); // Récupère l'élément <div> où les annonces seront affichées
        console.log(annonceContainer);

        annonceContainer.innerHTML = ""; // Vide le contenu actuel du <div> pour éviter d'afficher des annonces en double
        // Sélectionne uniquement les 2 premières annonces (index 0 et 1)
        const annoncesAccueil = annonces.slice(0, 2);

        annoncesAccueil.forEach(annonce => { // Parcourt chaque annonce dans le tableau d'annonces récupéré    
            const annonceHtml = `
                <hr>
                <div class="annonce" id="annonce-${annonce.id}">
                    <div class="left-details-announce">
                        <h3>${annonce.produit}</h3>
                        <em>Recolte aujourd'hui a ${annonce.ville}</em>
                        <p>Quantité: ${annonce.quantite} kg</p>
                    </div>
                    <div class="right-details-announce">
                        <h3> ${annonce.prix} $ / kg </h3>
                        <p><em>Publiée il y a </em></p>
                        <button>Plus de détails</button>
                    </div>
                </div>
            `;
            annonceContainer.insertAdjacentHTML("beforeend", annonceHtml); // Ajoute l'annonce à la page
            
        });
    } catch (error) {
        console.error("Erreur lors du chargement des annonces :", error);
    }
}

async function chargerCarteAnnonces() {
    const mapElement = document.getElementById("map");
    if (!mapElement) return;

    const map = L.map("map").setView([45.4215, -75.6972], 11);
    const domaineTuiles = "tile.openstreetmap.org";

    L.tileLayer(`https://{s}.${domaineTuiles}/{z}/{x}/{y}.png`, {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    try {
        const response = await fetch("/annonces/");
        const annonces = await response.json();
        console.log(annonces.lat)
        const marqueurs = [];

        annonces.forEach((annonce) => {
           
            if (annonce.lat !== null && annonce.long !== null) {
                const marker = L.circleMarker([annonce.lat, annonce.long], {
                    radius: 10,
                    fillColor: "#16497B", 
                    color: "#ffffff",     // Bordure blanche
                    weight: 1,
                    opacity: 1,
                    fillOpacity: 0.8
                }).addTo(map);
                marker.bindPopup(`
                    <strong>🌱 ${annonce.produit}</strong><br>
                    Quantité : ${annonce.quantite}<br>
                    Prix : ${annonce.prix} $<br>
                    📍 ${annonce.adresse}, ${annonce.ville} (${annonce.code_postal})<br>
                    📞 ${annonce.contact}
                `);
                marqueurs.push(marker);
            }
        });

        if (marqueurs.length > 0) {
            const groupe = L.featureGroup(marqueurs);
            map.fitBounds(groupe.getBounds(), { padding:[40, 40], maxZoom: 13 });
        }
    } catch (erreur) {
        console.error("Erreur lors du chargement de la carte :", erreur);
    }
}
