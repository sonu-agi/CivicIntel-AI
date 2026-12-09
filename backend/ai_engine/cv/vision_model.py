import io
import logging
import os
import cv2
import joblib
import numpy as np
from PIL import Image
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split

logger = logging.getLogger(__name__)

CV_DIR = os.path.dirname(__file__)
MODEL_PATH = os.path.join(CV_DIR, "civic_vision_model.pkl")
DATASET_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.dirname(CV_DIR))),
    "data",
    "Urban Civic Issues Image Dataset Potholes and Garb",
)

ISSUE_MAPPING = {
    "pothole": {
        "title": "Pothole / Road Damage Detected",
        "department": "Roads & Traffic",
        "priority": "High Priority",
    },
    "garbage": {
        "title": "Garbage Accumulation Detected",
        "department": "Solid Waste Management",
        "priority": "High Priority",
    },
    "normal": {
        "title": "No Critical Road/Waste Hazard Detected",
        "department": "General Review",
        "priority": "Standard",
    },
}


def extract_features(img_bgr: np.ndarray) -> np.ndarray:
    """Extract HSV color histograms + spatial edge/gradient features for fast CPU classification."""
    resized = cv2.resize(img_bgr, (128, 128))
    hsv = cv2.cvtColor(resized, cv2.COLOR_BGR2HSV)

    # 3D-marginal HSV histograms (8 + 8 + 8 = 24 bins)
    h_hist = cv2.calcHist([hsv], [0], None, [8], [0, 180]).flatten()
    s_hist = cv2.calcHist([hsv], [1], None, [8], [0, 256]).flatten()
    v_hist = cv2.calcHist([hsv], [2], None, [8], [0, 256]).flatten()

    for hist in (h_hist, s_hist, v_hist):
        total = hist.sum()
        if total > 0:
            hist /= total

    # Grayscale texture & edge statistics across a 4x4 spatial grid
    gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
    sobelx = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
    sobely = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
    grad_mag = np.sqrt(sobelx ** 2 + sobely ** 2)

    grid_feats = []
    cell = 32
    for r in range(0, 128, cell):
        for c in range(0, 128, cell):
            patch_g = gray[r : r + cell, c : c + cell]
            patch_e = grad_mag[r : r + cell, c : c + cell]
            grid_feats.extend(
                [
                    float(patch_g.mean()) / 255.0,
                    float(patch_g.std()) / 255.0,
                    float(patch_e.mean()) / 255.0,
                    float(patch_e.std()) / 255.0,
                ]
            )

    return np.concatenate([h_hist, s_hist, v_hist, np.array(grid_feats, dtype=np.float32)])


def _collect_image_paths(folder: str, max_count: int) -> list[str]:
    if not os.path.isdir(folder):
        return []
    exts = {".jpg", ".jpeg", ".png", ".webp"}
    paths = [
        os.path.join(folder, f)
        for f in os.listdir(folder)
        if os.path.splitext(f)[1].lower() in exts
    ]
    paths.sort(key=lambda p: os.path.getsize(p))
    return paths[:max_count]


def train_vision_model(max_per_class: int = 60) -> dict:
    """Train a RandomForest image classifier on the local Pothole & Garbage dataset."""
    pothole_paths = _collect_image_paths(os.path.join(DATASET_DIR, "pothole", "yes"), max_per_class)
    garbage_paths = _collect_image_paths(os.path.join(DATASET_DIR, "garbage", "yes"), max_per_class)
    normal_p = _collect_image_paths(os.path.join(DATASET_DIR, "pothole", "no"), max_per_class // 2)
    normal_g = _collect_image_paths(os.path.join(DATASET_DIR, "garbage", "no"), max_per_class // 2)
    normal_paths = normal_p + normal_g

    samples = (
        [(p, "pothole") for p in pothole_paths]
        + [(p, "garbage") for p in garbage_paths]
        + [(p, "normal") for p in normal_paths]
    )

    if not samples:
        raise FileNotFoundError(f"Dataset folders not found under: {DATASET_DIR}")

    X, y = [], []
    for path, label in samples:
        img = cv2.imread(path)
        if img is None:
            continue
        X.append(extract_features(img))
        y.append(label)

    X_arr = np.array(X)
    y_arr = np.array(y)

    X_train, X_test, y_train, y_test = train_test_split(
        X_arr, y_arr, test_size=0.2, random_state=42, stratify=y_arr
    )

    clf = RandomForestClassifier(
        n_estimators=150,
        max_depth=18,
        random_state=42,
        n_jobs=-1,
    )
    clf.fit(X_train, y_train)

    preds = clf.predict(X_test)
    acc = float(accuracy_score(y_test, preds))
    report = classification_report(y_test, preds)

    joblib.dump(clf, MODEL_PATH)
    return {
        "samples": len(y_arr),
        "test_accuracy": round(acc, 4),
        "model_path": MODEL_PATH,
        "report": report,
    }


class VisionPipeline:
    def __init__(self):
        self.model = None
        if os.path.exists(MODEL_PATH):
            try:
                self.model = joblib.load(MODEL_PATH)
            except Exception as exc:
                logger.warning("Could not load %s: %s", MODEL_PATH, exc)

    def _ensure_model(self):
        if self.model is None and os.path.exists(MODEL_PATH):
            self.model = joblib.load(MODEL_PATH)

    def analyze_image(self, image_bytes: bytes) -> dict:
        """Classify an uploaded civic grievance image and map it to a municipal department."""
        pil_img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        rgb = np.array(pil_img)
        bgr = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)

        self._ensure_model()
        if self.model is not None:
            feats = extract_features(bgr).reshape(1, -1)
            probs = self.model.predict_proba(feats)[0]
            classes = list(self.model.classes_)
            best_idx = int(np.argmax(probs))
            detected = str(classes[best_idx])
            confidence = round(float(probs[best_idx]), 3)
            class_probs = {str(c): round(float(p), 3) for c, p in zip(classes, probs)}
            mode = "trained_random_forest"
        else:
            # Deterministic CV feature fallback until civic_vision_model.pkl is trained locally
            resized = cv2.resize(bgr, (128, 128))
            gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
            hsv = cv2.cvtColor(resized, cv2.COLOR_BGR2HSV)
            edges = cv2.Canny(gray, 80, 180)
            edge_density = float(np.mean(edges > 0))
            sat_mean = float(np.mean(hsv[:, :, 1])) / 255.0

            if sat_mean > 0.28 and edge_density > 0.14:
                detected = "garbage"
                confidence = round(min(0.88, 0.58 + sat_mean * 0.5), 3)
            elif edge_density > 0.08:
                detected = "pothole"
                confidence = round(min(0.86, 0.55 + edge_density), 3)
            else:
                detected = "normal"
                confidence = 0.65

            class_probs = {detected: confidence}
            mode = "cv_feature_fallback"

        meta = ISSUE_MAPPING.get(detected, ISSUE_MAPPING["normal"])
        return {
            "status": "success",
            "ai_analysis": {
                "mode": mode,
                "detected_class": detected,
                "detected_issue": meta["title"],
                "confidence": confidence,
                "class_probabilities": class_probs,
                "mapped_department": meta["department"],
                "suggested_priority": meta["priority"],
            },
        }


vision_pipeline = VisionPipeline()

if __name__ == "__main__":
    stats = train_vision_model()
    print(f"Trained on {stats['samples']} images | Test Accuracy: {stats['test_accuracy']:.4f}")
    print(stats["report"])
