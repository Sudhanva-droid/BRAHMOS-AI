from typing import Any, List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api import dependencies
from app.models.user import User
from app.schemas.assignment import Assignment, AssignmentCreate, AssignmentUpdate
from app.services.assignment_service import assignment_service

router = APIRouter()

def get_current_faculty(
    current_user: User = Depends(dependencies.get_current_active_user),
) -> User:
    if current_user.role not in ["faculty", "admin"]:
        raise HTTPException(
            status_code=403, detail="The user doesn't have enough privileges. Faculty access required."
        )
    return current_user

@router.get("/", response_model=List[Assignment])
def read_assignments(
    db: Session = Depends(dependencies.get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(dependencies.get_current_active_user),
) -> Any:
    """
    Retrieve assignments. If faculty, retrieve only their assignments. If student, retrieve all (or based on logic).
    """
    if current_user.role == "faculty":
        assignments = assignment_service.get_multi_by_owner(
            db=db, owner_id=current_user.id, skip=skip, limit=limit
        )
    else:
        assignments = assignment_service.get_multi(db, skip=skip, limit=limit)
    return assignments

@router.post("/", response_model=Assignment)
def create_assignment(
    *,
    db: Session = Depends(dependencies.get_db),
    assignment_in: AssignmentCreate,
    current_user: User = Depends(get_current_faculty),
) -> Any:
    """
    Create new assignment. Only faculty can create assignments.
    """
    assignment = assignment_service.create_with_owner(
        db=db, obj_in=assignment_in, owner_id=current_user.id
    )
    return assignment

@router.put("/{id}", response_model=Assignment)
def update_assignment(
    *,
    db: Session = Depends(dependencies.get_db),
    id: int,
    assignment_in: AssignmentUpdate,
    current_user: User = Depends(get_current_faculty),
) -> Any:
    """
    Update an assignment.
    """
    assignment = assignment_service.get(db=db, id=id)
    if not assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")
    if assignment.created_by != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=400, detail="Not enough permissions")
    assignment = assignment_service.update(db=db, db_obj=assignment, obj_in=assignment_in)
    return assignment

@router.delete("/{id}", response_model=Assignment)
def delete_assignment(
    *,
    db: Session = Depends(dependencies.get_db),
    id: int,
    current_user: User = Depends(get_current_faculty),
) -> Any:
    """
    Delete an assignment.
    """
    assignment = assignment_service.get(db=db, id=id)
    if not assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")
    if assignment.created_by != current_user.id and current_user.role != "admin":
        raise HTTPException(status_code=400, detail="Not enough permissions")
    assignment = assignment_service.remove(db=db, id=id)
    return assignment
