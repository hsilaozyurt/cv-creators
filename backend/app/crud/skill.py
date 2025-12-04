from sqlalchemy.orm import Session
from app.models.skill import Skill
from app.schemas.skill import SkillCreate, SkillUpdate

def create_skill(db: Session, user_id: int, skill_data: SkillCreate):
    new_skill = Skill(**skill_data.dict(), user_id=user_id)
    db.add(new_skill)
    db.commit()
    db.refresh(new_skill)
    return new_skill

def get_skills(db: Session, user_id: int):
    return db.query(Skill).filter(Skill.user_id == user_id).all()

def update_skill(db: Session, skill_id: int, user_id: int, updates: SkillUpdate):
    skill = db.query(Skill).filter(Skill.id == skill_id, Skill.user_id == user_id).first()
    if not skill:
        return None
    for field, value in updates.dict(exclude_unset=True).items():
        setattr(skill, field, value)
    db.commit()
    db.refresh(skill)
    return skill

def delete_skill(db: Session, skill_id: int, user_id: int):
    skill = db.query(Skill).filter(Skill.id == skill_id, Skill.user_id == user_id).first()
    if not skill:
        return False
    db.delete(skill)
    db.commit()
    return True
