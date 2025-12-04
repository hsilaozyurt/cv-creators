from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..models.skill_suggestion import SkillSuggestion
from ..schemas.skill_suggestion import SkillSuggestionOut
from ..core.database import get_db  

router = APIRouter()

@router.get("/skill-suggestions/", response_model=List[SkillSuggestionOut])
def get_skill_suggestions(db: Session = Depends(get_db)):
    return db.query(SkillSuggestion).all()
