from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.schemas.user import UserCreate, UserLogin, UserOut
from app.crud.user import create_user, get_user_by_email, verify_password
from app.core.database import SessionLocal
from app.utils.jwt import create_access_token, get_current_user
from app.models.user import User

router = APIRouter()


# 🔌 Veritabanı bağlantısı dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# 📝 Kullanıcı Kayıt (Signup/Register)
@router.post("/register", response_model=UserOut)
def register(user: UserCreate, db: Session = Depends(get_db)):
    existing_user = get_user_by_email(db, user.email)
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    try:
        new_user = create_user(db, user)
        return new_user
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# 🔐 Kullanıcı Giriş (Login)
@router.post("/login")
def login(user: UserLogin, db: Session = Depends(get_db)):
    db_user = get_user_by_email(db, user.email)
    if not db_user or not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=400, detail="Invalid email or password")

    access_token = create_access_token(data={"sub": db_user.email})
    return {"access_token": access_token, "token_type": "bearer"}


# 👤 Kullanıcı Bilgileri (JWT ile erişilir)
@router.get("/me", response_model=UserOut)
def read_users_me(current_user: User = Depends(get_current_user)):
    return current_user
