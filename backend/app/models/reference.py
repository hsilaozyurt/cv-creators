from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base

class Reference(Base):
    __tablename__ = "references"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    company_name = Column(String, nullable=True)
    contact_person = Column(String, nullable=True)
    phone_number = Column(String, nullable=True)
    email_address = Column(String, nullable=True)
    on_request = Column(Boolean, default=False)

    user = relationship("User", back_populates="references")
