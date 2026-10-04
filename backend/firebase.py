import firebase_admin
from firebase_admin import credentials
import os
import logging
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# Try to initialize Firebase Admin SDK
try:
    # Expecting the path to the service account JSON file to be in the environment variable
    cred_path = os.getenv("FIREBASE_CREDENTIALS_PATH")
    
    if cred_path and os.path.exists(cred_path):
        cred = credentials.Certificate(cred_path)
        firebase_admin.initialize_app(cred)
        logger.info(f"Firebase Admin SDK initialized successfully using {cred_path}")
    else:
        logger.warning(f"Firebase credentials not found at {cred_path}. Firebase Admin SDK is NOT initialized. Please add serviceAccountKey.json")
except Exception as e:
    logger.error(f"Failed to initialize Firebase Admin SDK: {e}")

def get_firebase_app():
    try:
        return firebase_admin.get_app()
    except ValueError:
        return None
