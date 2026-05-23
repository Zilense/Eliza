from fastapi import APIRouter, File, UploadFile
from pydantic import BaseModel
from langchain_classic.chains import create_retrieval_chain
from langchain_classic.chains.combine_documents import create_stuff_documents_chain
from langchain_community.vectorstores import Chroma
from langchain_core.prompts import ChatPromptTemplate
from langchain_ollama import OllamaLLM
from rag.ingest import crawl_website, parse_pdf
from rag.llmchain import ask_agent
from rag.vector_store import (
    CHROMA_PATH, 
    embeddings_model, 
    inspect_database, 
    process_and_store_text
)

router = APIRouter()

class CrawlRequest(BaseModel):
    url: str

class QuestionRequest(BaseModel):
    question : str


@router.post("/crawl")
def crawl_endpoint(request: CrawlRequest):
    scraped_data = crawl_website(request.url, max_pages=500)
    
    if not scraped_data:
        return {"status": "error", "message": "Aucune donnée n'a pu être extraite."}
        
    total_chars = sum(len(page["content"]) for page in scraped_data)
    total_chunks_saved = 0
    
    for page in scraped_data:
        chunks = process_and_store_text(content=page["content"], source_id=page["url"], is_html=True)
        total_chunks_saved += chunks
    
    return {
        "status": "success", 
        "pages_scraped": len(scraped_data),
        "total_character_count": total_chars,
        "total_chunks_saved": total_chunks_saved,
        "Premiere url scrapée": scraped_data[0] if scraped_data else None,
        "message": "Site web entièrement indexé et découpé dans la base de données !"
    }

@router.post("/upload_pdf")
async def upload_pdf_endpoint(file: UploadFile = File(...)):
    """Endpoint pour uploader, lire et indexer un fichier PDF."""
    if not file.filename.endswith('.pdf'):
        return {"status": "error", "message": "Le fichier doit être au format .pdf"}
        
    content = await file.read()
    extracted_text = parse_pdf(content)
    
    if extracted_text.startswith("Erreur"):
        return {"status": "error", "message": extracted_text}
        
    chunks_saved = process_and_store_text(content=extracted_text, source_id=file.filename , is_html=False)
    
    return {
        "status": "success",
        "filename": file.filename,
        "character_count": len(extracted_text),
        "chunks_saved": chunks_saved,
        "preview": extracted_text[:200] if len(extracted_text) > 200 else extracted_text,
        "message": "PDF traité et sauvegardé dans la mémoire de l'IA avec succès !"
    }

@router.get("/debug/database")
def debug_database():
    return inspect_database()

@router.post("/ask")
def ask_question(request: QuestionRequest):
    try:
        result = ask_agent(request.question)
        
        return {
            "status": "success",
            "question": request.question,
            "reponse": result["answer"],
            "sources": result["sources"]
        }
        
    except Exception as e:
        return {"status": "error", "message": f"Erreur de l'agent : {str(e)}"}