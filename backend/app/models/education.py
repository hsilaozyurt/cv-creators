from sqlalchemy import Column, Integer, String, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Education(Base):
    __tablename__ = "education"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    degree = Column(String, nullable=False)
    school = Column(String, nullable=False)
    city = Column(String, nullable=True)
    start_month = Column(String, nullable=True)
    start_year = Column(String, nullable=True)
    end_month = Column(String, nullable=True)
    end_year = Column(String, nullable=True)
    description = Column(Text, nullable=True)

    user = relationship("User", back_populates="educations")
