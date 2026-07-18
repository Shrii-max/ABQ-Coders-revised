import joblib
import pandas as pd
from pathlib import Path
# ============================================
# Load Saved Files
# ============================================

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = BASE_DIR / "saved_modules" / "model.pkl"
ENCODER_PATH = BASE_DIR / "saved_modules" / "encoder.pkl"

model = joblib.load(MODEL_PATH)
encoder = joblib.load(ENCODER_PATH)

# ============================================
# Sample Data
# ============================================

new_item = pd.DataFrame({
    "BrandName": ["Nike"],
    "Category": ["Shoes"],
    "MRP": [3000]
})

# ============================================
# Encode
# ============================================

new_item_encoded = encoder.transform(new_item)

# ============================================
# Predict
# ============================================

prediction = model.predict(new_item_encoded)

prediction = round(max(0, prediction[0]))

print(prediction)