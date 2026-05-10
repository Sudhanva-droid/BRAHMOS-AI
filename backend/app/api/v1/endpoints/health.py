from typing import Any

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.api import dependencies

router = APIRouter()

@router.get("/db-test")
def test_db_connection(
    db: Session = Depends(dependencies.get_db)
) -> Any:
    """
    Test the database connection.
    """
    try:
        # Execute a simple query to ensure the database is reachable
        db.execute(text("SELECT 1"))
        return {"status": "success", "message": "Database connection is fully operational."}
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Database connection failed: {str(e)}"
        )
