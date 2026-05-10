from typing import List, Optional
from sqlalchemy.orm import Session

from app.models.submission import Submission
from app.models.assignment import Assignment
from app.schemas.submission import SubmissionCreate, SubmissionUpdate

class SubmissionService:
    def get(self, db: Session, id: int) -> Optional[Submission]:
        return db.query(Submission).filter(Submission.id == id).first()

    def get_multi_by_student(
        self, db: Session, *, student_id: int, skip: int = 0, limit: int = 100
    ) -> List[Submission]:
        return (
            db.query(Submission)
            .filter(Submission.student_id == student_id)
            .offset(skip)
            .limit(limit)
            .all()
        )

    def get_multi_by_assignment(
        self, db: Session, *, assignment_id: int, skip: int = 0, limit: int = 100
    ) -> List[Submission]:
        return (
            db.query(Submission)
            .filter(Submission.assignment_id == assignment_id)
            .offset(skip)
            .limit(limit)
            .all()
        )

    def get_faculty_submissions(
        self, db: Session, *, faculty_id: int, skip: int = 0, limit: int = 100
    ) -> List[Submission]:
        # Get submissions for all assignments created by this faculty
        return (
            db.query(Submission)
            .join(Assignment, Submission.assignment_id == Assignment.id)
            .filter(Assignment.created_by == faculty_id)
            .offset(skip)
            .limit(limit)
            .all()
        )

    def create_with_student(
        self, db: Session, *, obj_in: SubmissionCreate, student_id: int
    ) -> Submission:
        db_obj = Submission(
            assignment_id=obj_in.assignment_id,
            student_id=student_id,
            file_path=obj_in.file_path,
            submission_text=obj_in.submission_text,
            status=obj_in.status or "pending",
        )
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def update(
        self, db: Session, *, db_obj: Submission, obj_in: SubmissionUpdate
    ) -> Submission:
        update_data = obj_in.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(db_obj, field, value)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)
        return db_obj

    def remove(self, db: Session, *, id: int) -> Submission:
        obj = db.query(Submission).get(id)
        db.delete(obj)
        db.commit()
        return obj

submission_service = SubmissionService()
