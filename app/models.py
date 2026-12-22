import sys
from pathlib import Path
sys.path.append(str(Path(__file__).resolve().parents[1]))
from datetime import datetime
from sqlalchemy import String, DateTime, Integer, Float
from sqlalchemy.orm import Mapped, mapped_column
from app.database import Base

class Annonce(Base):
    '''Creee un table dans la base de donnee'''
    __tablename__ = "annonces"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    produit: Mapped[str] = mapped_column(String, nullable=False)
    quantite: Mapped[int] = mapped_column(Integer, nullable=True)
    prix: Mapped[float] = mapped_column(Float, nullable=False)
    #date: Mapped[datetime] = mapped_column(DateTime, nullable=False)
    description: Mapped[str] = mapped_column(String, nullable=True)
    ville: Mapped [str] = mapped_column(String, nullable = False)
    adresse: Mapped [str] = mapped_column(String, nullable = False)
    code_postal: Mapped [str] = mapped_column(String, nullable = False)
    lat: Mapped[float] = mapped_column(Float, nullable=True)
    long: Mapped[float] = mapped_column(Float, nullable=True) 
    contact: Mapped [str] = mapped_column(String, nullable = False)
    