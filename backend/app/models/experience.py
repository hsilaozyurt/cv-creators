from sqlalchemy import Column, Integer, String, Text, Date, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Experience(Base):
    __tablename__ = "experiences"

    id = Column(Integer, primary_key=True, index=True)
    job_title = Column(String, nullable=False)
    city = Column(String)
    employer = Column(String)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date)
    description = Column(Text)
    user_id = Column(Integer, ForeignKey("users.id"))

    user = relationship("User", back_populates="experiences")
