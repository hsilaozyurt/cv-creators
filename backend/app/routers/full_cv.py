from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db

from app.models import (
    User,
    PersonalInfo,
    Education,
    Experience,
    Skill,
    ContactInfo,
    Reference,
    Interest
)
from app.utils.jwt import get_current_user  
from app.schemas.full_cv import FullCVOut

router = APIRouter(tags=["Full CV"])  # ❗️prefix kaldırıldı

@router.get("/full-cv", response_model=FullCVOut)
def get_full_cv(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not current_user:
        raise HTTPException(status_code=401, detail="Unauthorized")

    try:
        user_id = current_user.id
        print("Kullanıcı ID:", user_id)

        personal_info = db.query(PersonalInfo).filter_by(user_id=user_id).first()
        education = db.query(Education).filter_by(user_id=user_id).all()
        experience = db.query(Experience).filter_by(user_id=user_id).all()
        skills = db.query(Skill).filter_by(user_id=user_id).all()
        contact_info = db.query(ContactInfo).filter_by(user_id=user_id).first()
        references = db.query(Reference).filter_by(user_id=user_id).all()
        interests = db.query(Interest).filter_by(user_id=user_id).all()

        return {
            "personal_info": personal_info,
            "education": education,
            "experience": experience,
            "skills": skills,
            "contact_info": contact_info,
            "references": references,
            "interests": interests
        }
    except Exception as e:
        print("HATA:", str(e))
        raise HTTPException(status_code=500, detail="Internal Server Error")
