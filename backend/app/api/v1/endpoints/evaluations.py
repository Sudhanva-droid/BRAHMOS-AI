from typing import Any

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api import dependencies
from app.models.user import User
from app.schemas.evaluation import EvaluationRequest, EvaluationResult
from app.services.evaluation_service import evaluation_service

router = APIRouter()

def get_current_faculty(
    current_user: User = Depends(dependencies.get_current_active_user),
) -> User:
    if current_user.role not in ["faculty", "admin"]:
        raise HTTPException(
            status_code=403, detail="The user doesn't have enough privileges. Faculty access required."
        )
    return current_user

@router.post("/test", response_model=EvaluationResult)
def test_evaluation(
    *,
    request: EvaluationRequest,
    current_user: User = Depends(get_current_faculty),
) -> Any:
    """
    Directly test the AI evaluation engine without tying it to a specific database submission.
    Requires Faculty or Admin privileges.
    """
    try:
        result = evaluation_service.evaluate_submission(request)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Evaluation failed: {str(e)}")

from app.schemas.evaluation import Evaluation as EvaluationSchema

@router.post("/submission/{submission_id}", response_model=EvaluationSchema)
def evaluate_submission_endpoint(
    *,
    db: Session = Depends(dependencies.get_db),
    submission_id: int,
    current_user: User = Depends(get_current_faculty),
) -> Any:
    """
    Trigger the AI Evaluation pipeline for a specific submission.
    Fetches the assignment model answer, student text, evaluates, and persists the result.
    Requires Faculty or Admin privileges.
    """
    try:
        # In a real app, we should also check if current_user owns the assignment 
        # linked to this submission.
        eval_record = evaluation_service.trigger_submission_evaluation(
            db=db, submission_id=submission_id
        )
        
        # Map the JSON list back to the Pydantic schema
        return {
            "id": eval_record.id,
            "submission_id": eval_record.submission_id,
            "similarity_score": eval_record.similarity_score,
            "marks_awarded": eval_record.marks_awarded,
            "confidence_percentage": eval_record.confidence_percentage,
            "ai_feedback": eval_record.ai_feedback,
            "detected_weak_concepts": eval_record.weak_concepts or []
        }
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI Evaluation pipeline failed: {str(e)}")
