# Log Entry: Project Initialization & Tech Stack Decisions
**Date:** 2026-07-31
**Time:** 10:31 IST

## Context
Based on the IEEE supervisor's recommendations, we are building a Multimodal Civic Intelligence Platform capable of fusing NLP (for text complaints) and Computer Vision (for images). The system aims to go beyond basic complaint tracking to provide predictive analytics, hot-spot mapping, and actionable intelligence for government decision-makers.

## Decisions Made
1. **Frontend (Mobile Citizen App)**: We have selected **React Native (Expo)** to ensure a single codebase compiles to both iOS and Android platforms, maximizing public accessibility and ensuring rapid iteration.
2. **Backend & AI Engine**: We have selected **Python with FastAPI**. This decision is driven by the need for cost-effectiveness and performance. By unifying the backend API and the AI inference engine (handling PyTorch/YOLO/Transformers) within Python, we eliminate the need for cross-service communication and dual hosting costs.
3. **Frontend (Government Dashboard)**: We will utilize **React/Next.js** for building the web-based intelligence dashboard for city officials.
4. **Data Management**: The `data/` directory will hold the primary datasets:
   - **BMC Dataset**: For textual intelligence (NLP, classification, sentiment).
   - **QR4Change Dataset**: For visual intelligence (Pothole and Garbage detection).

## Next Steps
- Initialize backend FastAPI scaffold.
- Scaffold React Native Expo app.
- Scaffold Next.js Admin dashboard.
