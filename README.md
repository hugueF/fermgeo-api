# fermgeo-api

🇫🇷 *[Lire ce README en français](/README-fr.md)*

**FastAPI backend and interactive map for real-time discovery of local agricultural products in the Ottawa-Gatineau region.**

* **Live Application:** [https://fermgeo-api.onrender.com](https://fermgeo-api.onrender.com)
* **Project Status:** Active Development (*Initial architecture deployed — Cloud migration in progress*)

> *Note: The user interface is currently in French, targeting local agricultural producers and consumers in the Ottawa-Gatineau area.*

---

## Project Objective
![FermGeo UI Preview](assets/apercu-accueil.png)

**FermGeo** connects local producers and buyers in the Ottawa-Gatineau region through an interactive mapping interface. From a technical standpoint, this project serves as a hands-on lab to design, deploy, and scale a web application toward a **modern, resilient, and automated Cloud architecture**.

---

## Current Architecture

![Current FermGeo Architecture](assets/mermaid-diagram-architecture-en.png)

### Tech Stack
* **Backend:** Python, FastAPI, Pydantic (data validation), SQLAlchemy (ORM).
* **Frontend:** HTML5, CSS3, JavaScript (Vanilla ES6+ `fetch`), Leaflet.js (OpenStreetMap mapping).
* **Database:** SQLite (initial development environment).
* **Deployment:** Render (continuous deployment from GitHub).

---

## Implemented Features
![Listing Creation Flow](assets/mermaid-diagram-flux-publication-en.png)

- [x] **Complete REST API:** Creation and retrieval of product listings (`product`, `quantity`, `city`, `GPS coordinates`, `date`) and health check endpoint (`/health`).
- [x] **Interactive Geolocation:** Dynamic display of local points of sale across Ottawa-Gatineau on an OpenStreetMap (Leaflet) map with detailed popups.
- [x] **Dynamic Feed:** Asynchronous rendering of the latest listings on the homepage using JavaScript.
- [x] **Continuous Deployment:** Automated production deployment on Render on every push to the main branch.

---

## Roadmap: Cloud Evolution
![Target Cloud Architecture](assets/mermaid-diagram-architecture_cible-en.png)

To prepare the application for production scaling, the following infrastructure milestones are planned:

- [ ] **Cloud Data Persistence:** Migrate from SQLite to a managed **PostgreSQL** cloud instance with schema migrations via **Alembic** and environment variable security (`.env`).
- [ ] **Containerization:** Create a multi-stage `Dockerfile` and a `docker-compose.yml` to isolate the API and database in reproducible environments.
- [ ] **Continuous Integration (CI/CD):** Implement a **GitHub Actions** pipeline to automatically run unit and integration test suites (`pytest`) on every `git push`.
- [ ] **API Security:** Add rate limiting, strict CORS policies, and JWT-based authentication.

---

## Local Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd fermgeo
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv .venv
   # On Windows:
   .venv\Scripts\activate
   # On macOS / Linux:
   source .venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
   *(Or manually: `pip install fastapi uvicorn sqlalchemy`)*

4. **Start the local server:**
   ```bash
   python -m uvicorn app.main:app --reload
   ```
   Keep the server running while browsing the application.

## Useful Links (Local & Production)

* **Homepage (Local):** `http://127.0.0.1:8000` (loads listings from `/annonces/`)
* **API Health Check (`/health`):** `http://127.0.0` | [Live Version](https://onrender.com)
* **Interactive API Docs (Swagger):** `http://127.0.0` | [Live Version](https://onrender.com)

---

## Author

**Hugues Franklin** — 1st-Year Software Engineering (CO-OP) Student at the University of Ottawa  
* [GitHub Profile](https://github.com/hugueF)
