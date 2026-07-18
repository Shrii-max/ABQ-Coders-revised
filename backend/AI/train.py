import joblib
import pandas as pd

from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    root_mean_squared_error,  
    r2_score
)

# ============================================================
# Dataset Path
# ============================================================

DATASET_PATH = "dataset/Final_dataset.csv"

# ============================================================
# Load Dataset
# ============================================================

df = pd.read_csv(DATASET_PATH)
if "Unnamed: 0" in df.columns:
    df = df.drop(columns=["Unnamed: 0"])

print("=" * 50)
print("Dataset Loaded Successfully")
print("=" * 50)

print(df.head())

# ============================================================
# Features & Target
# ============================================================
print(df.columns.tolist())
X = df.drop(columns=["SellPrice"])
y = df["SellPrice"]

# ============================================================
# Feature Engineering
# ============================================================

categorical_features = [
    "BrandName",
    "Category"
]

preprocessor = ColumnTransformer(
    transformers=[
        (
            "cat",
            OneHotEncoder(handle_unknown="ignore"),
            categorical_features
        )
    ],
    remainder="passthrough"
)

X_encoded = preprocessor.fit_transform(X)

print("\nFeature Engineering Completed")
print("Original Shape :", X.shape)
print("Encoded Shape  :", X_encoded.shape)

# ============================================================
# Train Test Split
# ============================================================

X_train, X_test, y_train, y_test = train_test_split(
    X_encoded,
    y,
    test_size=0.2,
    random_state=42
)

print("\nTrain-Test Split Completed")
print("Train :", X_train.shape)
print("Test  :", X_test.shape)

# ============================================================
# Model Training
# ============================================================

model = LinearRegression()

model.fit(X_train, y_train)

print("\nModel Training Completed")

# ============================================================
# Prediction
# ============================================================ 

y_pred = model.predict(X_test)

# ============================================================
# Evaluation
# ============================================================

mae = mean_absolute_error(y_test, y_pred)

mse = mean_squared_error(y_test, y_pred)

rmse = root_mean_squared_error(y_test, y_pred)

r2 = r2_score(y_test, y_pred)

print("\n" + "=" * 50)
print("MODEL EVALUATION")
print("=" * 50)

print(f"MAE  : {mae:.2f}")
print(f"MSE  : {mse:.2f}")
print(f"RMSE : {rmse:.2f}")
print(f"R²   : {r2:.4f}")

# ============================================================
# Save Model
# ============================================================

joblib.dump(model, "saved_modules/model.pkl")

joblib.dump(preprocessor, "saved_modules/encoder.pkl")

print("\n" + "=" * 50)
print("Model Saved Successfully")
print("Encoder Saved Successfully")
print("=" * 50)