from pydantic import BaseModel
from typing import Optional

class ReferenceBase(BaseModel):
    company_name: Optional[str] = None
    contact_person: Optional[str] = None
    phone_number: Optional[str] = None
    email_address: Optional[str] = None
    on_request: Optional[bool] = False

class ReferenceCreate(ReferenceBase):
    pass

class ReferenceUpdate(ReferenceBase):
    pass

class ReferenceOut(ReferenceBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
