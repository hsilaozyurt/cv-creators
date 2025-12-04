from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.utils.jwt import get_current_user
from app.models.user import User
from app.schemas.reference import ReferenceCreate, ReferenceOut, ReferenceUpdate
from app.crud import reference as crud

router = APIRouter(prefix="/api/reference", tags=["Reference"])

@router.post("/", response_model=ReferenceOut)
def create(reference: ReferenceCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return crud.create_reference(db, current_user.id, reference)

@router.get("/", response_model=List[ReferenceOut])
def get_all(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    return crud.get_references(db, current_user.id)

@router.delete("/{ref_id}")
def delete(ref_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    deleted = crud.delete_reference(db, current_user.id, ref_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Reference not found")
    return {"detail": "Deleted successfully"}

@router.put("/{ref_id}", response_model=ReferenceOut)
def update(ref_id: int, reference: ReferenceUpdate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    updated = crud.update_reference(db, current_user.id, ref_id, reference)
    if not updated:
        raise HTTPException(status_code=404, detail="Reference not found")
    return updated
