from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import Base, engine
from app.routers import skill_suggestion, full_cv

from app.routers import (
    auth,
    personal_info,
    education,
    experience,
    interest,
    contact_info,
    skill,
    reference
)

# ✅ Önce app objesini tanımlamalısın
app = FastAPI()

# ✅ CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # frontend backend aynı portta değilse gerekli
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Veritabanı tablolarını oluştur
Base.metadata.create_all(bind=engine)

# ✅ Kök endpoint
@app.get("/")
def read_root():
    return {"message": "CV Creator Backend is running 🚀"}

# ✅ Tüm routerları tanımla
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(personal_info.router, prefix="/api/personal-info", tags=["Personal Info"])
app.include_router(experience.experience_router)  # prefix bu dosyanın içinde
app.include_router(education.router)
app.include_router(interest.router, prefix="/api/interest", tags=["Interest"])
app.include_router(contact_info.router)
app.include_router(skill.router)
app.include_router(reference.router)
app.include_router(skill_suggestion.router, prefix="/api", tags=["Skill Suggestions"])
app.include_router(full_cv.router, prefix="/api", tags=["CV"])
