from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import os

app = FastAPI()

FIREBASE_API_KEY = os.getenv("FIREBASE_API_KEY", "AIzaSyDQRe6PngHfk1NFsOagnMO90AAn1eaIW8w")

class User(BaseModel):
    email: str
    password: str

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],  
)

@app.post("/signup")
def signup(user: User):
    url = f"https://identitytoolkit.googleapis.com/v1/accounts:signUp?key={FIREBASE_API_KEY}"
    payload = {
        "email": user.email,
        "password": user.password,
        "returnSecureToken": True
    }
    res = requests.post(url, json=payload)
    if res.status_code == 200:
        return res.json()
    else:
        raise HTTPException(status_code=400, detail=res.json())

@app.post("/login")
def login(user: User):
    url = f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={FIREBASE_API_KEY}"
    payload = {
        "email": user.email,
        "password": user.password,
        "returnSecureToken": True
    }
    res = requests.post(url, json=payload)

    if res.status_code == 200:
        data = res.json()
        return {"idToken": data.get("idToken"), "email": data.get("email")}
    else:
        error = res.json()
        raise HTTPException(status_code=401, detail=error.get("error", {}).get("message", "Login failed"))

