from typing import Optional
from datetime import datetime
from pydantic import BaseModel

class SubmissionBase(BaseModel):
    assignment_id: int
    file_path: Optional[str] = None
    submission_text: Optional[str] = None
    status: Optional[str] = "pending"

class SubmissionCreate(SubmissionBase):
    pass

class SubmissionUpdate(BaseModel):
    file_path: Optional[str] = None
    submission_text: Optional[str] = None
    status: Optional[str] = None

class SubmissionInDBBase(SubmissionBase):
    id: int
    student_id: int
    submitted_at: datetime

    class Config:
        orm_mode = True

class Submission(SubmissionInDBBase):
    pass
