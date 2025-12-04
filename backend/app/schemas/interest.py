from pydantic import BaseModel
from typing import Optional

class InterestBase(BaseModel):
    hobby: str

class InterestCreate(InterestBase):
    pass

class InterestRead(InterestBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
        
class InterestUpdate(BaseModel):
    hobby: str
