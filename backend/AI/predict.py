import joblib
import pandas as pd

# ============================================
# Load Saved Files
# ============================================

model = joblib.load("saved_modules/model.pkl")

encoder = joblib.load("saved_modules/encoder.pkl")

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

print("Predicted Price :", prediction)