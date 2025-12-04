from sqlalchemy.orm import Session
from app.models.experience import Experience
from app.schemas.experience import ExperienceCreate
from app.schemas.experience import ExperienceUpdate

def create_experience(db: Session, experience_data: ExperienceCreate, user_id: int):
    db_experience = Experience(**experience_data.dict(), user_id=user_id)
    db.add(db_experience)
    db.commit()
    db.refresh(db_experience)
    return db_experience

def get_user_experiences(db: Session, user_id: int):
    return db.query(Experience).filter(Experience.user_id == user_id).all()

def delete_experience(db: Session, experience_id: int, user_id: int):
    exp = db.query(Experience).filter(Experience.id == experience_id, Experience.user_id == user_id).first()
    if exp:
        db.delete(exp)
        db.commit()
        return True
    return False
def update_experience(db: Session, experience_id: int, user_id: int, new_data: ExperienceUpdate):
    experience = db.query(Experience).filter(Experience.id == experience_id, Experience.user_id == user_id).first()
    if not experience:
        return None

    for field, value in new_data.dict(exclude_unset=True).items():
        setattr(experience, field, value)

    db.commit()
    db.refresh(experience)
    return experience