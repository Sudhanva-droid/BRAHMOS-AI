from typing import List, Optional
from pydantic import BaseModel

class EvaluationResult(BaseModel):
    similarity_score: float
    marks_awarded: float
    confidence_percentage: float
    ai_feedback: str
    detected_weak_concepts: List[str]

class EvaluationRequest(BaseModel):
    model_answer: str
    student_submission: str
    max_marks: float = 10.0

class EvaluationInDBBase(EvaluationResult):
    id: int
    submission_id: int
    
    class Config:
        orm_mode = True

class Evaluation(EvaluationInDBBase):
    pass
