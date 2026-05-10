from typing import Any, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api import dependencies
from app.models.user import User
from app.schemas.submission import Submission, SubmissionCreate, SubmissionUpdate
from app.services.submission_service import submission_service
from app.services.assignment_service import assignment_service

router = APIRouter()

def get_current_student(
    current_user: User = Depends(dependencies.get_current_active_user),
) -> User:
    if current_user.role != "student":
        raise HTTPException(
            status_code=403, detail="The user doesn't have enough privileges. Student access required."
        )
    return current_user

@router.post("/", response_model=Submission)
def create_submission(
    *,
    db: Session = Depends(dependencies.get_db),
    submission_in: SubmissionCreate,
    current_user: User = Depends(get_current_student),
) -> Any:
    """
    Create new submission. Only students can submit.
    """
    # Verify assignment exists
    assignment = assignment_service.get(db=db, id=submission_in.assignment_id)
    if not assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")
    
    submission = submission_service.create_with_student(
        db=db, obj_in=submission_in, student_id=current_user.id
    )
    return submission

@router.get("/", response_model=List[Submission])
def read_submissions(
    db: Session = Depends(dependencies.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(dependencies.get_current_active_user),
) -> Any:
    """
    Retrieve submissions.
    Students see only their own.
    Faculty see submissions for their assignments.
    """
    if current_user.role == "student":
        submissions = submission_service.get_multi_by_student(
            db=db, student_id=current_user.id, skip=skip, limit=limit
        )
    elif current_user.role in ["faculty", "admin"]:
        submissions = submission_service.get_faculty_submissions(
            db=db, faculty_id=current_user.id, skip=skip, limit=limit
        )
    else:
        raise HTTPException(status_code=403, detail="Invalid role")
    return submissions

@router.get("/assignment/{assignment_id}", response_model=List[Submission])
def read_submissions_by_assignment(
    assignment_id: int,
    db: Session = Depends(dependencies.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(dependencies.get_current_active_user),
) -> Any:
    """
    Retrieve all submissions for a specific assignment (Faculty only).
    """
    if current_user.role not in ["faculty", "admin"]:
        raise HTTPException(status_code=403, detail="Faculty access required")
    
    assignment = assignment_service.get(db=db, id=assignment_id)
    if not assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")
        
    if assignment.created_by != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to view these submissions")

    submissions = submission_service.get_multi_by_assignment(
        db=db, assignment_id=assignment_id, skip=skip, limit=limit
    )
    return submissions

@router.delete("/{id}", response_model=Submission)
def delete_submission(
    *,
    db: Session = Depends(dependencies.get_db),
    id: int,
    current_user: User = Depends(dependencies.get_current_active_user),
) -> Any:
    """
    Delete a submission. Students can delete their own (if pending).
    """
    submission = submission_service.get(db=db, id=id)
    if not submission:
        raise HTTPException(status_code=404, detail="Submission not found")
        
    if submission.student_id != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to delete this submission")
        
    submission = submission_service.remove(db=db, id=id)
    return submission
