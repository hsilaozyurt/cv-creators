from pydantic import BaseModel
from typing import Optional

class SkillBase(BaseModel):
    name: str
    level: str

class SkillCreate(SkillBase):
    pass

class SkillUpdate(BaseModel):
    name: Optional[str] = None
    level: Optional[str] = None

class SkillOut(SkillBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True
