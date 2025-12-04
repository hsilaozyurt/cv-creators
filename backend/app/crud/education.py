from sqlalchemy.orm import Session
from app.models.education import Education
from app.schemas.education import EducationCreate, EducationUpdate

# CREATE
def create_education(db: Session, education_data: EducationCreate, user_id: int):
    new_edu = Education(**education_data.dict(), user_id=user_id)
    db.add(new_edu)
    db.commit()
    db.refresh(new_edu)
    return new_edu

# READ
def get_user_educations(db: Session, user_id: int):
    return db.query(Education).filter(Education.user_id == user_id).all()

# DELETE
def delete_education(db: Session, education_id: int, user_id: int):
    edu = db.query(Education).filter(Education.id == education_id, Education.user_id == user_id).first()
    if edu:
        db.delete(edu)
        db.commit()
        return True
    return False

# UPDATE
def update_education(db: Session, education_id: int, user_id: int, new_data: EducationUpdate):
    edu = db.query(Education).filter(Education.id == education_id, Education.user_id == user_id).first()
    if not edu:
        return None
    for key, value in new_data.dict(exclude_unset=True).items():
        setattr(edu, key, value)
    db.commit()
    db.refresh(edu)
    return edu
