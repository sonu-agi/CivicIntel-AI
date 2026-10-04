from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Civic Intelligence Platform API")

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Complaint(BaseModel):
    title: str
    description: str
    location: str
    # In future, image and other metadata will be added

@app.get("/")
def read_root():
    return {"message": "Welcome to Civic Intelligence Platform API"}

@app.post("/api/complaints")
def submit_complaint(complaint: Complaint):
    # Mock submission logic
    return {"status": "success", "message": "Complaint received", "data": complaint}

@app.get("/api/health")
def health_check():
    return {"status": "ok"}
