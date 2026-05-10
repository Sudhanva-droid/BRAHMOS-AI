from sqlalchemy import Column, Integer, String, Float, Text, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func

from app.db.database import Base

class Evaluation(Base):
    __tablename__ = "evaluations"

    id = Column(Integer, primary_key=True, index=True)
    submission_id = Column(Integer, ForeignKey("submissions.id"), nullable=False, unique=True, index=True)
    
    similarity_score = Column(Float, nullable=False)
    marks_awarded = Column(Float, nullable=False)
    confidence_percentage = Column(Float, nullable=False)
    
    ai_feedback = Column(Text, nullable=False)
    weak_concepts = Column(JSON, nullable=True) # Storing list of strings
    
    evaluated_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationship
    submission = relationship("Submission", backref="evaluation")
