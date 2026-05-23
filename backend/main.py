from fastapi import FastAPI
from api.routes import router

app = FastAPI(
    title="InstantExpert AI API",
    description="API pour générer des chatbots RAG d'entreprise",
    version="1.0.0"
)

app.include_router(router)
    
@app.get("/")
def read_root():
    return {"status": "success", "message": "Hello world"}