from pydantic import BaseModel
from datetime import date
from typing import Optional

class ExperienceBase(BaseModel):
    job_title: str
    city: Optional[str] = None
    employer: Optional[str] = None
    start_date: date
    end_date: Optional[date] = None
    description: Optional[str] = None

class ExperienceCreate(ExperienceBase):
    pass

class ExperienceRead(ExperienceBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True


class ExperienceOut(ExperienceBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True

class ExperienceUpdate(BaseModel):
    job_title: Optional[str] = None
    city: Optional[str] = None
    employer: Optional[str] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    description: Optional[str] = None

    class Config:
        from_attributes = True
