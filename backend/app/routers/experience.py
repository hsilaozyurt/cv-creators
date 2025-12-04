from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.schemas.experience import (
    ExperienceCreate,
    ExperienceRead,
    ExperienceUpdate,
    ExperienceOut,
)
from app.crud import experience as crud_exp
from app.core.database import get_db
from app.utils.jwt import get_current_user
from app.models.user import User

experience_router = APIRouter(
    prefix="/api/experience",
    tags=["Experience"]
)

@experience_router.post("/", response_model=ExperienceRead)
def create_experience(
    experience: ExperienceCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return crud_exp.create_experience(db, experience, user_id=current_user.id)

@experience_router.get("/", response_model=List[ExperienceRead])
def read_experiences(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return crud_exp.get_user_experiences(db, current_user.id)

@experience_router.put("/{experience_id}", response_model=ExperienceOut)
def update_experience_entry(
    experience_id: int,
    experience_data: ExperienceUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    updated = crud_exp.update_experience(db, experience_id, current_user.id, experience_data)
    if not updated:
        raise HTTPException(status_code=404, detail="Experience not found")
    return updated

@experience_router.delete("/{experience_id}")
def delete_experience(
    experience_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    success = crud_exp.delete_experience(db, experience_id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Experience not found")
    return {"detail": "Deleted successfully"}
