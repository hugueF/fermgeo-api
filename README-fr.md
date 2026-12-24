# fermgeo-api

EN *[Read this README in english](/README.md)*

**Backend FastAPI et carte interactive pour la découverte en temps réel de produits agricoles locaux dans la région d'Ottawa-Gatineau.**

* **Application en ligne :** [https://fermgeo-api.onrender.com](https://fermgeo-api.onrender.com)
* **Statut du projet :** En développement actif (*Architecture initiale déployée — Migration Cloud en cours*)

---

## Objectif du projet
![Aperçu de l'interface FermGeo](assets/apercu-accueil.png)

**FermGeo** connecte les producteurs locaux et les acheteurs d'Ottawa-Gatineau grâce à une interface cartographique interactive. D'un point de vue technique, ce projet me sert de laboratoire pratique pour concevoir, déployer et faire évoluer une application web vers une **architecture Cloud moderne, résiliente et automatisée**.

---

## Architecture actuelle

![Architecture actuelle de FermGeo](assets/mermaid-diagram-architecture.png)



### Stack technique
* **Backend :** Python, FastAPI, Pydantic (validation des données), SQLAlchemy (ORM).
* **Frontend :** HTML5, CSS3, JavaScript (Vanilla ES6+ `fetch`), Leaflet.js (cartographie OpenStreetMap).
* **Base de données :** SQLite (environnement de développement initial).
* **Déploiement :** Render (intégration continue depuis GitHub).

---

## Fonctionnalités implémentées
![Flux de création d'une annonce](assets/mermaid-diagram-flux-publication.png)

- [x] **API REST complète :** Création et récupération d'annonces (`produit`, `quantité`, `ville`, `coordonnées GPS`, `date`) et point de contrôle de santé (`/health`).
- [x] **Géolocalisation interactive :** Affichage dynamique des points de vente d'Ottawa-Gatineau sur une carte OpenStreetMap (Leaflet) avec infobulles détaillées.
- [x] **Fil d'actualité dynamique :** Rendu asynchrone des dernières annonces sur la page d'accueil via JavaScript.
- [x] **Déploiement continu :** Mise en production automatisée sur Render à chaque mise à jour de la branche principale.

---

## Feuille de route : Évolution vers le Cloud (Roadmap)
![Architecture cible Cloud](assets/mermaid-diagram-architecture_cible.png)

Afin de préparer l'application à une mise à l'échelle en production, voici les prochaines briques d'infrastructure prévues :

- [ ] **Persistance des données Cloud :** Migration de SQLite vers une instance **PostgreSQL** managée dans le cloud avec gestion des migrations via **Alembic** et sécurisation des secrets (`.env`).
- [ ] **Conteneurisation :** Création d'un `Dockerfile` multi-étapes et d'un `docker-compose.yml` pour isoler l'API et la base de données dans des environnements reproductibles.
- [ ] **Intégration Continue (CI/CD) :** Mise en place d'un pipeline **GitHub Actions** exécutant automatiquement une suite de tests unitaires et d'intégration (`pytest`) à chaque `git push`.
- [ ] **Sécurisation de l'API :** Ajout de la limitation de débit (*Rate Limiting*), configuration stricte des règles CORS et authentification par jetons JWT.

---

## Installation et exécution en local

1. **Cloner le dépôt :**
   ```bash
   git clone https://github.com
   cd fermgeo
   ```

2. **Créer et activer un environnement virtuel :**
   ```bash
   python -m venv .venv
   # Sur Windows :
   .venv\Scripts\activate
   # Sur macOS / Linux :
   source .venv/bin/activate
   ```

3. **Installer les dépendances :**
   ```bash
   pip install -r requirements.txt
   ```
   *(Ou manuellement : `pip install fastapi uvicorn sqlalchemy`)*

4. **Lancer le serveur local :**
   ```bash
   python -m uvicorn app.main:app --reload
   ```
   Gardez le serveur démarré pendant la navigation.

## Liens utiles (Local & Production)

* **Page d'accueil (Local) :** `http://127.0.0` (charge les annonces depuis `/annonces/`)
* **État de santé de l'API (`/health`) :** `http://127.0.0` | [Version en ligne](https://onrender.com)
* **Documentation interactive (Swagger) :** `http://127.0.0` | [Version en ligne](https://onrender.com)

---

## Auteur

**Hugues Franklin** — Étudiant en Génie logiciel (1re année coop) à l'Université d'Ottawa  
* [Profil GitHub](https://github.com/hugueF)
