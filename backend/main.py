from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import datetime
from firebase import get_firebase_app
from firebase_admin import firestore
from ai_engine.cv.vision_model import vision_pipeline

app = FastAPI(title="Civic Care Platform API")

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Complaint(BaseModel):
    id: Optional[str] = None
    title: str
    description: str
    location: str
    priority: Optional[str] = "Standard"
    department: Optional[str] = "Unassigned"
    status: Optional[str] = "Pending Review"
    timestamp: Optional[str] = None

# In-Memory Database for local Demo
MOCK_COMPLAINTS = [
    { "id": "TN-992", "title": "Severe Pothole on OMR", "location": "OMR Road, Zone 15", "priority": "High Priority", "department": "Roads & Traffic", "status": "AI Validated", "lat": 12.967, "lng": 80.25, "image": 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=400&q=80', "timestamp": datetime.datetime.now().isoformat() },
    { "id": "TN-993", "title": "Illegal Garbage Dumping", "location": "T Nagar, Zone 10", "priority": "High Priority", "department": "Solid Waste Management", "status": "Pending Review", "lat": 13.04, "lng": 80.23, "image": 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=400&q=80', "timestamp": datetime.datetime.now().isoformat() },
    { "id": "TN-994", "title": "Broken Streetlight", "location": "Kanchipuram North", "priority": "Standard", "department": "Electricity", "status": "Resolved", "lat": 12.83, "lng": 79.70, "image": 'https://images.unsplash.com/photo-1517700687132-0268ec3bce22?auto=format&fit=crop&w=400&q=80', "timestamp": datetime.datetime.now().isoformat() },
    { "id": "TN-995", "title": "Water Pipe Burst", "location": "Velachery, Zone 13", "priority": "High Priority", "department": "Hydraulics", "status": "AI Validated", "lat": 12.98, "lng": 80.22, "image": 'https://images.unsplash.com/photo-1581699741517-50e50d0bbbc9?auto=format&fit=crop&w=400&q=80', "timestamp": datetime.datetime.now().isoformat() },
    { "id": "TN-996", "title": "Fallen Tree Branches", "location": "Adyar, Zone 13", "priority": "Standard", "department": "Garden Dept", "status": "In Progress", "lat": 13.00, "lng": 80.25, "image": 'https://images.unsplash.com/photo-1540544837505-1a843f5ea9b6?auto=format&fit=crop&w=400&q=80', "timestamp": datetime.datetime.now().isoformat() },
]

@app.get("/")
def read_root():
    return {"message": "Welcome to Civic Care Platform API"}

@app.get("/api/complaints")
def get_complaints():
    return MOCK_COMPLAINTS

@app.post("/api/complaints")
def submit_complaint(complaint: dict):
    # Simulate DB Auto-Increment ID
    new_id = f"TN-99{len(MOCK_COMPLAINTS) + 7}"
    complaint["id"] = new_id
    complaint["timestamp"] = datetime.datetime.now().isoformat()
    # Prepend so it shows up first
    MOCK_COMPLAINTS.insert(0, complaint)
    return {"status": "success", "id": new_id, "complaint": complaint}

@app.get("/api/health")
def health_check():
    return {"status": "ok"}

@app.post("/api/ai/analyze-image")
async def analyze_civic_image(file: UploadFile = File(...)):
    """
    Accepts an image upload and passes it through the AI Vision pipeline 
    to automatically detect the grievance type and map it to the correct department.
    """
    try:
        contents = await file.read()
        
        # Run CV Inference
        analysis_result = vision_pipeline.analyze_image(contents)
        
        return analysis_result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

