from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.models.personal_info import PersonalInfo
from app.schemas.personal_info import PersonalInfoCreate, PersonalInfoOut
from app.schemas.personal_info import PersonalInfoUpdate
from app.core.database import get_db
from app.utils.jwt import get_current_user
from app.models.user import User

router = APIRouter()

@router.post("/add", response_model=PersonalInfoOut)
def create_personal_info(
    info: PersonalInfoCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    personal_info = PersonalInfo(**info.dict(), user_id=current_user.id)
    db.add(personal_info)
    db.commit()
    db.refresh(personal_info)
    return personal_info

@router.get("/me", response_model=PersonalInfoOut)
def get_my_personal_info(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    info = db.query(PersonalInfo).filter(PersonalInfo.user_id == current_user.id).first()
    if not info:
        raise HTTPException(status_code=404, detail="No personal info found")
    return info

@router.get("/", tags=["Test"])
def public_info_test():
    return {"message": "Backend bağlantısı başarılı 🎉"}

@router.put("/update", response_model=PersonalInfoCreate)
def update_personal_info(
     info: PersonalInfoUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    db_info = db.query(PersonalInfo).filter(PersonalInfo.user_id == current_user.id).first()
    if not db_info:
        raise HTTPException(status_code=404, detail="Kayıt bulunamadı.")

    for field, value in info.dict(exclude_unset=True).items():         setattr(db_info, field, value)
    db.commit()
    db.refresh(db_info)
    return db_info

