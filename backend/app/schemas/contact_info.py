from pydantic import BaseModel, EmailStr
from typing import Optional

class ContactInfoBase(BaseModel):
    email: Optional[EmailStr] = None
    linkedin: Optional[str] = None
    instagram: Optional[str] = None
    twitter: Optional[str] = None
    github: Optional[str] = None
    website: Optional[str] = None

class ContactInfoCreate(ContactInfoBase):
    pass

class ContactInfoUpdate(ContactInfoBase):
    pass

class ContactInfoOut(ContactInfoBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
