from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import date


class PersonalInfoOut(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    address: str
    city: str
    zip_code: str
    birth_date: Optional[date]

    class Config:
        orm_mode = True


class EducationOut(BaseModel):
    id: int
    school_name: str
    degree: str
    field_of_study: Optional[str]
    start_date: date
    end_date: Optional[date]

    class Config:
        orm_mode = True


class ExperienceOut(BaseModel):
    id: int
    company: str
    position: str
    start_date: date
    end_date: Optional[date]
    description: Optional[str]

    class Config:
        orm_mode = True


class SkillOut(BaseModel):
    id: int
    name: str
    level: str

    class Config:
        orm_mode = True


class InterestOut(BaseModel):
    id: int
    hobby: str

    class Config:
        orm_mode = True


class ReferenceOut(BaseModel):
    id: int
    company: str
    person: str
    phone: str
    email: str

    class Config:
        orm_mode = True



class ContactInfoOut(BaseModel):
    linkedin: Optional[str]
    instagram: Optional[str]
    twitter: Optional[str]
    email: Optional[str]

    class Config:
        orm_mode = True


# ANA model
class FullCVOut(BaseModel):
    personal_info: Optional[PersonalInfoOut]
    education: List[EducationOut]
    experience: List[ExperienceOut]
    skills: List[SkillOut]
    interests: List[InterestOut]
    references: List[ReferenceOut]
    contact_info: Optional[ContactInfoOut]

    class Config:
        orm_mode = True
