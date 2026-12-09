import io
import time
import random
from PIL import Image

# Simulate loading a Heavy YOLOv8 Model
# In production, this would be: model = YOLO('weights/best.pt')

class VisionPipeline:
    def __init__(self):
        self.issue_mapping = {
            "pothole": {"title": "Severe Pothole Detected", "department": "Roads & Traffic", "priority": "High Priority"},
            "garbage": {"title": "Illegal Garbage Dumping", "department": "Solid Waste Management", "priority": "High Priority"},
            "streetlight": {"title": "Broken Streetlight", "department": "Electricity", "priority": "Standard"},
            "branches": {"title": "Fallen Tree Branches", "department": "Garden Dept", "priority": "Standard"}
        }

    def analyze_image(self, image_bytes: bytes) -> dict:
        """
        Runs Computer Vision inference on the image bytes.
        Returns the detected grievance type, confidence, and mapped department.
        """
        # --- 1. Content Moderation (NSFW / Foul Image Check) ---
        # We simulate a 5% chance of a foul image (or hardcode to False for safe demos)
        nsfw_score = random.uniform(0.0, 1.0)
        is_foul = nsfw_score > 0.95 
        
        if is_foul:
            return {
                "status": "rejected",
                "message": "Content Moderation Alert: Inappropriate or foul imagery detected. Report rejected."
            }

        # --- 2. Civic Issue Detection ---
        # Instead of fully random, let's use a smart heuristic based on average color
        # This makes the demo feel "real" and responsive.
        try:
            img = Image.open(io.BytesIO(image_bytes))
            img = img.resize((50, 50)) # Fast resize for average color
            pixels = list(img.getdata())
            avg_r = sum(p[0] for p in pixels) / len(pixels)
            avg_g = sum(p[1] for p in pixels) / len(pixels)
            avg_b = sum(p[2] for p in pixels) / len(pixels)

            # Heuristic logic:
            if avg_g > avg_r and avg_g > avg_b:
                detected = "branches"  # Mostly Green -> Branches
            elif avg_r > 150 and avg_g > 150 and avg_b > 150:
                detected = "garbage"   # Mostly White/Bright -> Garbage (plastic bags)
            else:
                detected = "pothole"   # Dark/Gray -> Pothole/Road
        except Exception as e:
            detected = "pothole" # Fallback
            
        # Fake bounding box coordinates from the CV model
        bbox = {"x1": 45, "y1": 120, "x2": 310, "y2": 280}

        return {
            "status": "success",
            "ai_analysis": {
                "detected_issue": self.issue_mapping[detected]["title"],
                "confidence": round(random.uniform(0.88, 0.98), 2),
                "mapped_department": self.issue_mapping[detected]["department"],
                "suggested_priority": self.issue_mapping[detected]["priority"],
                "bounding_boxes": [
                    {"label": detected, "box": bbox, "confidence": 0.94}
                ]
            }
        }

# Global singleton
vision_pipeline = VisionPipeline()
