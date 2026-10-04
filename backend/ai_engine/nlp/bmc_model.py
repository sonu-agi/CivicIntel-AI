import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib
import os
import logging

logger = logging.getLogger(__name__)

# Paths
DATA_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))), "data")
TRAIN_FILE = os.path.join(DATA_DIR, "bmc_train.csv")
MODEL_FILE = os.path.join(os.path.dirname(__file__), "bmc_satisfaction_model.pkl")
ENCODERS_FILE = os.path.join(os.path.dirname(__file__), "bmc_encoders.pkl")

def train_model(sample_size=50000):
    """
    Trains a predictive model on the BMC dataset to predict citizen satisfaction.
    Because the dataset is tabular (no raw text), we use a Random Forest on the categorical features.
    """
    if not os.path.exists(TRAIN_FILE):
        logger.error(f"Dataset not found at {TRAIN_FILE}")
        return False
        
    logger.info(f"Loading {sample_size} rows from BMC dataset...")
    # Read a sample to save memory and time
    df = pd.read_csv(TRAIN_FILE, nrows=sample_size)
    
    # Target variable
    if 'citizen_satisfied' not in df.columns:
        logger.error("Target 'citizen_satisfied' not in dataset!")
        return False
        
    y = df['citizen_satisfied']
    
    # Select features
    features = [
        'ward_code', 'complaint_category', 'department_assigned', 
        'severity', 'has_photo_evidence', 'has_gps_location', 
        'resolution_days', 'infrastructure_age_years'
    ]
    
    X = df[features].copy()
    
    # Handle missing values
    X.ffill(inplace=True)
    
    # Label encoding for categorical variables
    encoders = {}
    categorical_cols = ['ward_code', 'complaint_category', 'department_assigned', 'severity']
    
    for col in categorical_cols:
        le = LabelEncoder()
        X[col] = le.fit_transform(X[col].astype(str))
        encoders[col] = le
        
    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    logger.info("Training Random Forest Classifier...")
    model = RandomForestClassifier(n_estimators=50, max_depth=10, random_state=42)
    model.fit(X_train, y_train)
    
    # Evaluate
    preds = model.predict(X_test)
    acc = accuracy_score(y_test, preds)
    logger.info(f"Model trained! Accuracy: {acc:.4f}")
    
    # Save model and encoders
    joblib.dump(model, MODEL_FILE)
    joblib.dump(encoders, ENCODERS_FILE)
    logger.info(f"Model saved to {MODEL_FILE}")
    
    return True

def predict_satisfaction(features_dict):
    """
    Predicts if a citizen will be satisfied based on complaint features.
    """
    if not os.path.exists(MODEL_FILE) or not os.path.exists(ENCODERS_FILE):
        logger.warning("Model files not found. Attempting to train model first...")
        success = train_model(sample_size=10000) # train quick model
        if not success:
            return None
            
    model = joblib.load(MODEL_FILE)
    encoders = joblib.load(ENCODERS_FILE)
    
    # Create DataFrame from input
    df = pd.DataFrame([features_dict])
    
    # Apply encoders
    for col, le in encoders.items():
        if col in df.columns:
            # Handle unseen labels gracefully
            df[col] = df[col].apply(lambda x: x if x in le.classes_ else le.classes_[0])
            df[col] = le.transform(df[col].astype(str))
            
    # Reorder columns to match training
    expected_cols = [
        'ward_code', 'complaint_category', 'department_assigned', 
        'severity', 'has_photo_evidence', 'has_gps_location', 
        'resolution_days', 'infrastructure_age_years'
    ]
    
    # Fill missing columns with 0
    for col in expected_cols:
        if col not in df.columns:
            df[col] = 0
            
    X = df[expected_cols]
    
    # Predict
    prob = model.predict_proba(X)[0][1]
    prediction = int(model.predict(X)[0])
    
    return {
        "predicted_satisfied": bool(prediction),
        "confidence": float(prob)
    }

if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    train_model()
