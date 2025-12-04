from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.education import Education
from app.schemas.education import EducationCreate, EducationUpdate, EducationOut
from app.utils.jwt import get_current_user
from app.models.user import User
from typing import List


router = APIRouter(prefix="/api/education", tags=["Education"])

# CREATE
@router.post("/", response_model=EducationOut)
def create_education(
    education: EducationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    new_edu = Education(**education.dict(), user_id=current_user.id)
    db.add(new_edu)
    db.commit()
    db.refresh(new_edu)
    return new_edu

# READ
@router.get("/", response_model=List[EducationOut])
def get_educations(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(Education).filter(Education.user_id == current_user.id).all()

# DELETE
@router.delete("/{edu_id}")
def delete_education(
    edu_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    edu = db.query(Education).filter(Education.id == edu_id, Education.user_id == current_user.id).first()
    if not edu:
        raise HTTPException(status_code=404, detail="Education not found")
    db.delete(edu)
    db.commit()
    return {"detail": "Deleted successfully"}

# UPDATE
@router.put("/{edu_id}", response_model=EducationOut)
def update_education(
    edu_id: int,
    update_data: EducationUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    edu = db.query(Education).filter(Education.id == edu_id, Education.user_id == current_user.id).first()
    if not edu:
        raise HTTPException(status_code=404, detail="Education not found")

    for key, value in update_data.dict(exclude_unset=True).items():
        setattr(edu, key, value)

    db.commit()
    db.refresh(edu)
    return edu
