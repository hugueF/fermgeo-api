import sys
from pathlib import Path
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

sys.path.append(str(Path(__file__).resolve().parents[1]))

from routes.annonce_route import router as annonce_routeur
from app.database import Base, engine

app = FastAPI()
# create the database tables based on the models defined in app/models.py
Base.metadata.create_all(bind=engine)

# 1.  Road API routes for "annonces" (CRUD operations) before the static files and homepage route
app.include_router(annonce_routeur)

FRONTEND_DIR = Path(__file__).resolve().parents[1] / "frontend"

# 2. homepage route to serve the accueil.html file
@app.get("/", include_in_schema=False)
async def homepage():
    return FileResponse(FRONTEND_DIR / "accueil.html")

# 3. rest of the frontend (other pages HTML, CSS, JS, images)
app.mount("/", StaticFiles(directory=FRONTEND_DIR), name="frontend")
