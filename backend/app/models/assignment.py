from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.db.database import Base

class Assignment(Base):
    __tablename__ = "assignments"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    subject = Column(String, index=True, nullable=False)
    semester = Column(String, nullable=False)
    due_date = Column(DateTime(timezone=True), nullable=False)
    rubric_path = Column(String, nullable=True)
    model_answer = Column(Text, nullable=True)
    
    created_by = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Assuming User model has a relationship back to Assignment
    owner = relationship("User")
