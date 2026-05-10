from typing import Optional
from datetime import datetime
from pydantic import BaseModel

# Shared properties
class AssignmentBase(BaseModel):
    title: str
    subject: str
    semester: str
    due_date: datetime
    rubric_path: Optional[str] = None
    model_answer: Optional[str] = None

# Properties to receive on item creation
class AssignmentCreate(AssignmentBase):
    pass

# Properties to receive on item update
class AssignmentUpdate(AssignmentBase):
    title: Optional[str] = None
    subject: Optional[str] = None
    semester: Optional[str] = None
    due_date: Optional[datetime] = None

# Properties shared by models stored in DB
class AssignmentInDBBase(AssignmentBase):
    id: int
    created_by: int
    created_at: datetime

    class Config:
        orm_mode = True

# Properties to return to client
class Assignment(AssignmentInDBBase):
    pass
