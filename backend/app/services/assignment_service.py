from typing import List, Optional
from sqlalchemy.orm import Session

from app.models.assignment import Assignment
from app.schemas.assignment import AssignmentCreate, AssignmentUpdate

class AssignmentService:
    def get(self, db: Session, id: int) -> Optional[Assignment]:
        return db.query(Assignment).filter(Assignment.id == id).first()

    def get_multi(self, db: Session, skip: int = 0, limit: int = 100) -> List[Assignment]:
        return db.query(Assignment).offset(skip).limit(limit).all()

    def get_multi_by_owner(
        self, db: Session, *, owner_id: int, skip: int = 0, limit: int = 100
    ) -> List[Assignment]:
        return (
            db.query(Assignment)
            .filter(Assignment.created_by == owner_id)
            .offset(skip)
            .limit(limit)
            .all()
        )

    def create_with_owner(
        self, db: Session, *, obj_in: AssignmentCreate, owner_id: int
    ) -> Assignment:
        db_obj = Assignment(
            title=obj_in.title,
            subject=obj_in.subject,
            semester=obj_in.semester,
            due_date=obj_in.due_date,
            rubric_path=obj_in.rubric_path,
            created_by=owner_id
        )
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def update(
        self, db: Session, *, db_obj: Assignment, obj_in: AssignmentUpdate
    ) -> Assignment:
        update_data = obj_in.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_obj, field, value)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def remove(self, db: Session, *, id: int) -> Assignment:
        obj = db.query(Assignment).get(id)
        db.delete(obj)
        db.commit()
        return obj

assignment_service = AssignmentService()
