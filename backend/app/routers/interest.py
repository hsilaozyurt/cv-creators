from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.schemas.interest import InterestCreate, InterestRead
from app.crud import interest as crud_interest
from app.core.database import get_db
from app.utils.jwt import get_current_user
from app.models.user import User
from app.schemas.interest import InterestUpdate

router = APIRouter()

@router.post("/", response_model=InterestRead)
def create_interest(
    interest: InterestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return crud_interest.create_interest(db, interest, current_user.id)

@router.get("/", response_model=List[InterestRead])
def read_interests(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return crud_interest.get_user_interests(db, current_user.id)

@router.delete("/{interest_id}")
def delete_interest(
    interest_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    success = crud_interest.delete_interest(db, interest_id, current_user.id)
    if not success:
        raise HTTPException(status_code=404, detail="Interest not found")
    return {"detail": "Interest deleted"}
@router.put("/{interest_id}", response_model=InterestRead)
def update_interest(
    interest_id: int,
    updated_data: InterestUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    updated_interest = crud_interest.update_interest(db, interest_id, current_user.id, updated_data)
    if not updated_interest:
        raise HTTPException(status_code=404, detail="Interest not found")
    return updated_interest