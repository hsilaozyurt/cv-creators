from sqlalchemy import Column, Integer, String
from ..core.database import Base  # Veritabanı setup'ın buradaysa

class SkillSuggestion(Base):
    __tablename__ = "skill_suggestions"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
