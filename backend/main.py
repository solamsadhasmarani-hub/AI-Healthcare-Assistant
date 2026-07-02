from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="AI Healthcare Assistant",
    version="1.0"
)

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class SymptomRequest(BaseModel):
    symptoms: str


@app.get("/")
def home():
    return {
        "message": "Welcome to AI Healthcare Assistant"
    }


@app.get("/about")
def about():
    return {
        "project": "AI Healthcare Assistant",
        "developer": "Your Name",
        "version": "1.0"
    }


@app.post("/analyze")
def analyze(request: SymptomRequest):

    symptoms = request.symptoms.lower()

    if "fever" in symptoms and "cough" in symptoms:
        return {
            "disease": "Common Cold",
            "advice": "Drink plenty of water, take adequate rest, and consult a doctor if symptoms persist."
        }

    elif "fever" in symptoms:
        return {
            "disease": "Viral Fever",
            "advice": "Drink plenty of fluids and consult a doctor if fever continues."
        }

    elif "headache" in symptoms:
        return {
            "disease": "Migraine",
            "advice": "Rest in a quiet room and stay hydrated."
        }

    elif "stomach pain" in symptoms:
        return {
            "disease": "Gastritis",
            "advice": "Avoid spicy food and consult a doctor if pain is severe."
        }

    elif "cold" in symptoms:
        return {
            "disease": "Common Cold",
            "advice": "Take rest and drink warm fluids."
        }

    else:
        return {
            "disease": "Unknown",
            "advice": "Please consult a healthcare professional for a proper diagnosis."
        }