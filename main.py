import xgboost as xgb
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware  # <-- add this

# Load the XGBoost model
model = xgb.XGBClassifier()
model.load_model("xgb_credit_model2.ubj")

app = FastAPI()

# Enable CORS for your React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite + React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Define input schema
class CreditInput(BaseModel):
    LOAN: int
    MORTDUE: float
    VALUE: float
    YOJ: float
    DEROG: float
    DELINQ: float
    CLAGE: float
    NINQ: float
    CLNO: float
    DEBTINC: float
    REASON_HomeImp: int
    JOB_Other: int
    JOB_Office: int
    JOB_Sales: int
    JOB_ProfExe: int
    JOB_Self: int

# Root route
@app.get("/")
def home():
     return {"message": "✅ Credit Scoring API is running 🚀"}

# Prediction route
@app.post("/predict")
def predict_credit(data: CreditInput):
    try:
        input_data = [[
            data.LOAN, data.MORTDUE, data.VALUE, data.YOJ, data.DEROG,
            data.DELINQ, data.CLAGE, data.NINQ, data.CLNO, data.DEBTINC,
            data.REASON_HomeImp,
            data.JOB_Other, data.JOB_Office, data.JOB_Sales, data.JOB_ProfExe,
            data.JOB_Self
        ]]
        prediction = model.predict(input_data)[0]
        probability = model.predict_proba(input_data)[0][0]
        return {"prediction": int(prediction), "probability": float(f"{probability:.2f}") * 100}
    except Exception as e:
        return {"error": str(e)}
