from sqlalchemy.orm import Session
from app.models.reference import Reference
from app.schemas.reference import ReferenceCreate, ReferenceUpdate


def create_reference(db: Session, user_id: int, reference: ReferenceCreate):
    db_ref = Reference(**reference.dict(), user_id=user_id)
    db.add(db_ref)
    db.commit()
    db.refresh(db_ref)
    return db_ref

def get_references(db: Session, user_id: int):
    return db.query(Reference).filter(Reference.user_id == user_id).all()

def delete_reference(db: Session, user_id: int, ref_id: int):
    db_ref = db.query(Reference).filter(Reference.user_id == user_id, Reference.id == ref_id).first()
    if db_ref:
        db.delete(db_ref)
        db.commit()
    return db_ref

def update_reference(db: Session, user_id: int, ref_id: int, reference: ReferenceUpdate):
    db_ref = db.query(Reference).filter(Reference.user_id == user_id, Reference.id == ref_id).first()
    if not db_ref:
        return None
    for field, value in reference.dict(exclude_unset=True).items():
        setattr(db_ref, field, value)
    db.commit()
    db.refresh(db_ref)
    return db_ref
