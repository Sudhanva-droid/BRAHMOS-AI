import logging
from typing import List, Tuple
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

logger = logging.getLogger(__name__)

class SemanticEvaluationEngine:
    def __init__(self, model_name: str = 'all-MiniLM-L6-v2'):
        """
        Initialize the ML model. We use all-MiniLM-L6-v2 for fast, high-quality sentence embeddings.
        In a production environment, this should be loaded once at application startup.
        """
        try:
            self.model = SentenceTransformer(model_name)
            logger.info(f"Successfully loaded SentenceTransformer model: {model_name}")
        except Exception as e:
            logger.error(f"Failed to load ML model: {e}")
            raise

    def compute_similarity(self, model_answer: str, student_answer: str) -> float:
        """
        Compute the cosine similarity between the model answer and the student answer.
        Returns a float between 0.0 and 1.0.
        """
        if not model_answer.strip() or not student_answer.strip():
            return 0.0

        # Encode sentences to get their embeddings
        embeddings = self.model.encode([model_answer, student_answer])
        
        # Calculate cosine similarity
        similarity = cosine_similarity(
            [embeddings[0]], 
            [embeddings[1]]
        )[0][0]
        
        # Normalize to 0-1 (cosine similarity can be -1 to 1)
        normalized_sim = float(max(0.0, similarity))
        return normalized_sim

    def extract_weak_concepts(self, model_answer: str, student_answer: str, similarity_score: float) -> List[str]:
        """
        Detect potential weak concepts based on missing key terms.
        This is a basic heuristic approach. In advanced systems, this would use 
        Named Entity Recognition (NER) or specialized educational ontologies.
        """
        if similarity_score > 0.85:
            return []

        # Simple keyword extraction (words > 4 chars)
        model_words = set(w.lower() for w in model_answer.split() if len(w) > 4)
        student_words = set(w.lower() for w in student_answer.split() if len(w) > 4)
        
        # Find concepts present in model answer but missing in student submission
        missing_concepts = model_words - student_words
        
        # Return top 3 longest missing words as 'concepts'
        sorted_missing = sorted(list(missing_concepts), key=len, reverse=True)
        return sorted_missing[:3]

    def generate_feedback(self, similarity_score: float, missing_concepts: List[str]) -> str:
        """
        Generate contextual AI feedback based on the evaluation metrics.
        """
        if similarity_score >= 0.90:
            return "Excellent understanding of the core concepts. The explanation aligns perfectly with the expected model."
        elif similarity_score >= 0.75:
            feedback = "Good comprehension. "
            if missing_concepts:
                feedback += f"However, review concepts related to: {', '.join(missing_concepts)}."
            return feedback
        elif similarity_score >= 0.50:
            feedback = "Partial understanding demonstrated. The fundamental structure is present but lacks key academic depth. "
            if missing_concepts:
                feedback += f"Critical missing concepts detected: {', '.join(missing_concepts)}."
            return feedback
        else:
            return "Poor alignment with the expected model answer. Significant foundational gaps detected. Recommend thorough review of the source material."

    def calculate_confidence(self, student_length: int, model_length: int) -> float:
        """
        Calculate an AI confidence score based on input lengths and model heuristics.
        Extremely short or long answers reduce confidence.
        """
        if student_length == 0:
            return 100.0 # Confident that it's a 0
            
        ratio = min(student_length, model_length) / max(student_length, model_length)
        # Base confidence 75%, boosted by up to 24% based on length similarity
        confidence = 75.0 + (ratio * 24.0)
        return float(round(confidence, 1))

# Singleton instance for the application
ai_engine = SemanticEvaluationEngine()
