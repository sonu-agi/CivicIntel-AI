# CivicIntel AI

A multimodal civic intelligence platform combining a **FastAPI** backend, a **Next.js** analytics & hotspot dashboard, a **React Native (Expo)** citizen reporting app, and machine learning modules for municipal grievance management.

## Architecture

- **`backend/` (Python + FastAPI + Firebase Firestore)**
  - REST endpoints (`/api/complaints`, `/api/ai/analyze-image`, `/api/health`) in `backend/main.py`.
  - **`ai_engine/nlp/bmc_model.py`**: scikit-learn `RandomForestClassifier` trained on municipal complaint records to predict citizen satisfaction (`bmc_satisfaction_model.pkl`).
  - **`ai_engine/cv/vision_model.py`**: OpenCV HSV + Sobel spatial feature extractor and `RandomForestClassifier` trainer (`python ai_engine/cv/vision_model.py`) over the local Pothole & Garbage dataset, with deterministic CV fallback when `civic_vision_model.pkl` is absent.
- **`frontend-dashboard/` (Next.js 16 + TypeScript + Tailwind CSS)**
  - Administrative analytics, reports, and interactive geospatial hotspot mapping built with **Recharts** and **Leaflet (`react-leaflet`)**.
- **`mobile-citizen/` (React Native + Expo)**
  - Cross-platform mobile client for citizen grievance submission and status tracking.

## Setup

### 1. Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # or source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```
Place your own Firebase service account key locally (never commit `.env` or `*.json` credential files — both are ignored in `.gitignore`).

### 2. Dashboard
```bash
cd frontend-dashboard
npm install
npm run dev
```

### 3. Mobile Citizen App
```bash
cd mobile-citizen
npm install
npx expo start
```

## Notes
Large training datasets (`data/`) and credentials (`.env`, Firebase Admin SDK keys) are excluded via `.gitignore`.
