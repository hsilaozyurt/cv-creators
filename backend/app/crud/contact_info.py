from sqlalchemy.orm import Session
from app.models.contact_info import ContactInfo
from app.schemas.contact_info import ContactInfoCreate, ContactInfoUpdate

def create_contact_info(db: Session, user_id: int, data: ContactInfoCreate):
    new_contact = ContactInfo(**data.dict(), user_id=user_id)
    db.add(new_contact)
    db.commit()
    db.refresh(new_contact)
    return new_contact

def get_contact_info(db: Session, user_id: int):
    return db.query(ContactInfo).filter(ContactInfo.user_id == user_id).first()

def update_contact_info(db: Session, user_id: int, data: ContactInfoUpdate):
    contact = get_contact_info(db, user_id)
    if contact:
        for key, value in data.dict(exclude_unset=True).items():
            setattr(contact, key, value)
        db.commit()
        db.refresh(contact)
    return contact

def delete_contact_info(db: Session, user_id: int):
    contact = get_contact_info(db, user_id)
    if contact:
        db.delete(contact)
        db.commit()
    return contact
