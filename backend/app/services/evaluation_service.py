import math
from app.schemas.evaluation import EvaluationRequest, EvaluationResult
from app.utils.ai_engine import ai_engine

class EvaluationService:
    def evaluate_submission(self, request: EvaluationRequest) -> EvaluationResult:
        """
        Orchestrates the AI evaluation pipeline using the SemanticEvaluationEngine.
        """
        # 1. Compute Semantic Similarity
        similarity = ai_engine.compute_similarity(
            model_answer=request.model_answer,
            student_submission=request.student_submission
        )

        # 2. Extract Weak Concepts
        weak_concepts = ai_engine.extract_weak_concepts(
            model_answer=request.model_answer,
            student_submission=request.student_submission,
            similarity_score=similarity
        )

        # 3. Generate Feedback
        feedback = ai_engine.generate_feedback(
            similarity_score=similarity,
            missing_concepts=weak_concepts
        )

        # 4. Calculate Confidence Score
        confidence = ai_engine.calculate_confidence(
            student_length=len(request.student_submission),
            model_length=len(request.model_answer)
        )

        # 5. Calculate Final Marks (scaled to max_marks)
        # Apply a slight curve to avoid harsh penalties for minor phrasing differences
        curved_similarity = min(1.0, similarity * 1.1)
        raw_marks = curved_similarity * request.max_marks
        
        # Round to nearest 0.5
        rounded_marks = math.ceil(raw_marks * 2.0) / 2.0

        return EvaluationResult(
            similarity_score=round(similarity, 4),
            marks_awarded=rounded_marks,
            confidence_percentage=confidence,
            ai_feedback=feedback,
            detected_weak_concepts=weak_concepts
        )

    def trigger_submission_evaluation(
        self, db: Session, *, submission_id: int, max_marks: float = 10.0
    ) -> Any:
        from app.models.submission import Submission
        from app.models.assignment import Assignment
        from app.models.evaluation import Evaluation

        # Fetch submission
        submission = db.query(Submission).filter(Submission.id == submission_id).first()
        if not submission:
            raise ValueError("Submission not found")
        
        # Check if already evaluated
        existing_eval = db.query(Evaluation).filter(Evaluation.submission_id == submission_id).first()
        if existing_eval:
            raise ValueError("Submission already evaluated")

        # Fetch assignment to get model answer
        assignment = db.query(Assignment).filter(Assignment.id == submission.assignment_id).first()
        if not assignment or not assignment.model_answer:
            raise ValueError("Assignment or model_answer not found. Cannot evaluate.")

        if not submission.submission_text:
            raise ValueError("Submission text is empty. Cannot evaluate.")

        # Run AI Evaluation
        req = EvaluationRequest(
            model_answer=assignment.model_answer,
            student_submission=submission.submission_text,
            max_marks=max_marks
        )
        eval_result = self.evaluate_submission(req)

        # Persist to DB
        db_eval = Evaluation(
            submission_id=submission.id,
            similarity_score=eval_result.similarity_score,
            marks_awarded=eval_result.marks_awarded,
            confidence_percentage=eval_result.confidence_percentage,
            ai_feedback=eval_result.ai_feedback,
            weak_concepts=eval_result.detected_weak_concepts
        )
        db.add(db_eval)

        # Update submission status
        submission.status = "evaluated"
        
        db.commit()
        db.refresh(db_eval)
        
        return db_eval

evaluation_service = EvaluationService()
