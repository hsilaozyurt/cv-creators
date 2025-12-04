from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.schemas.skill import SkillCreate, SkillOut, SkillUpdate
from app.core.database import get_db
from app.utils.jwt import get_current_user
from app.models.user import User
from app.crud import skill as crud_skill

router = APIRouter(prefix="/api/skill", tags=["Skill"])

@router.post("/", response_model=SkillOut)
def create(skill: SkillCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return crud_skill.create_skill(db, current_user.id, skill)

@router.get("/", response_model=List[SkillOut])
def read_all(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return crud_skill.get_skills(db, current_user.id)

@router.put("/{skill_id}", response_model=SkillOut)
def update(skill_id: int, updates: SkillUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    skill = crud_skill.update_skill(db, skill_id, current_user.id, updates)
    if not skill:
        raise HTTPException(status_code=404, detail="Skill not found")
    return skill

@router.delete("/{skill_id}")
def delete(skill_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    success = crud_skill.delete_skill(db, skill_id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Skill not found")
    return {"detail": "Deleted successfully"}
