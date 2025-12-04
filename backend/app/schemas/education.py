from pydantic import BaseModel
from datetime import date
from typing import Optional

class EducationBase(BaseModel):
    degree: str
    school: str
    city: Optional[str]
    start_month: Optional[str]
    start_year: Optional[str]
    end_month: Optional[str]
    end_year: Optional[str]
    description: Optional[str]

class EducationCreate(EducationBase):
    pass

class EducationOut(EducationBase):
    id: int

class EducationRead(EducationBase):
    id: int
    user_id: int

class EducationUpdate(BaseModel):
    school_name: Optional[str] = None
    degree: Optional[str] = None
    field_of_study: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    grade: Optional[str] = None
    description: Optional[str] = None    

    class Config:
        from_attributes = True  
