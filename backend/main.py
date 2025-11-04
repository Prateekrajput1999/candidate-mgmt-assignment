from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
import json
from pathlib import Path

app = FastAPI(title="Candidate Management API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite's default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load mock data
DATA_FILE = Path(__file__).parent.parent / "mock-data" / "candidates.json"

def load_candidates():
    """Load candidates from JSON file"""
    with open(DATA_FILE, "r") as f:
        data = json.load(f)
    return data["candidates"]


@app.get("/")
def read_root():
    """Root endpoint"""
    return {"message": "Candidate Management API", "docs": "/docs"}


@app.get("/api/candidates")
def get_candidates(
    search: Optional[str] = Query(None, description="Search by name, position, or company"),
    full_text: Optional[bool] = Query(False, description="Enable full-text search across all fields"),
):
    """
    Get filtered candidates
    
    Args:
        search: Search term to filter candidates
        full_text: If True, search across all text fields. If False, only search name, position, company.
    """
    
    # Load all candidates
    candidates = load_candidates()
    
    if search:
        search_lower = search.lower()
        
        if full_text:
            # Full-text search: search across ALL text fields
            def matches_full_text(candidate):
                # Search in all string fields
                text_fields = [
                    candidate.get('name', ''),
                    candidate.get('position', ''),
                    candidate.get('company', ''),
                    candidate.get('job_title', ''),
                    candidate.get('status', ''),
                    candidate.get('action_link', ''),
                    candidate.get('source', ''),
                ]
                # Check if search term appears in any field
                return any(search_lower in str(field).lower() for field in text_fields)
            
            candidates = [c for c in candidates if matches_full_text(c)]
        else:
            # Standard search: only name, position, company
            candidates = [c for c in candidates
                          if search_lower in c['name'].lower() or
                             search_lower in c['position'].lower() or
                             search_lower in c['company'].lower()]
    
    return {
        "candidates": candidates,
        "total": len(candidates)
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
