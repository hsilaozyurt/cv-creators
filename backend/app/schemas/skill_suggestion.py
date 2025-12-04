from pydantic import BaseModel

class SkillSuggestionOut(BaseModel):
    id: int
    name: str

    class Config:
        orm_mode = True
