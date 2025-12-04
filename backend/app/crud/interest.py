from sqlalchemy.orm import Session
from app.models.interest import Interest
from app.schemas.interest import InterestCreate
from app.schemas.interest import InterestUpdate 

def create_interest(db: Session, interest: InterestCreate, user_id: int):
    db_interest = Interest(**interest.dict(), user_id=user_id)
    db.add(db_interest)
    db.commit()
    db.refresh(db_interest)
    return db_interest

def get_user_interests(db: Session, user_id: int):
    return db.query(Interest).filter(Interest.user_id == user_id).all()

def delete_interest(db: Session, interest_id: int, user_id: int):
    obj = db.query(Interest).filter(Interest.id == interest_id, Interest.user_id == user_id).first()
    if obj:
        db.delete(obj)
        db.commit()
        return True
    return False

def update_interest(db: Session, interest_id: int, user_id: int, new_data: InterestUpdate):
    db_interest = db.query(Interest).filter(Interest.id == interest_id, Interest.user_id == user_id).first()
    if not db_interest:
        return None

    db_interest.hobby = new_data.hobby
    db.commit()
    db.refresh(db_interest)
    return db_interest
