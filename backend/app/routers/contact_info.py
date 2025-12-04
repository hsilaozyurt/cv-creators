from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.utils.jwt import get_current_user
from app.schemas.contact_info import ContactInfoCreate, ContactInfoUpdate, ContactInfoOut
from app.models.user import User
from app.crud import contact_info as crud

router = APIRouter(prefix="/api/contact-info", tags=["Contact Info"])

@router.post("/", response_model=ContactInfoOut)
def create_contact(
    data: ContactInfoCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    existing = crud.get_contact_info(db, current_user.id)
    if existing:
        raise HTTPException(status_code=400, detail="Contact info already exists.")
    return crud.create_contact_info(db, current_user.id, data)

@router.get("/", response_model=ContactInfoOut)
def read_contact(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    contact = crud.get_contact_info(db, current_user.id)
    if not contact:
        raise HTTPException(status_code=404, detail="No contact info found.")
    return contact

@router.put("/", response_model=ContactInfoOut)
def update_contact(
    data: ContactInfoUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    contact = crud.update_contact_info(db, current_user.id, data)
    if not contact:
        raise HTTPException(status_code=404, detail="No contact info found.")
    return contact

@router.delete("/")
def delete_contact(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    deleted = crud.delete_contact_info(db, current_user.id)
    if not deleted:
        raise HTTPException(status_code=404, detail="No contact info found.")
    return {"detail": "Contact info deleted successfully."}
