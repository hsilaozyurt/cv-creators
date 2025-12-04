from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)

 
    educations = relationship("Education", back_populates="user", cascade="all, delete")
    experiences = relationship("Experience", back_populates="user", cascade="all, delete")
    interests = relationship("Interest", back_populates="user", cascade="all, delete")
    skills = relationship("Skill", back_populates="user", cascade="all, delete")
    references = relationship("Reference", back_populates="user", cascade="all, delete")  # ✅ eklendi

   
    contact_info = relationship("ContactInfo", back_populates="user", uselist=False, cascade="all, delete")
    personal_info = relationship("PersonalInfo", back_populates="user", uselist=False, cascade="all, delete")  # ✅ eklendi
