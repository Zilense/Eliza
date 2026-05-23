from langchain_text_splitters import HTMLHeaderTextSplitter, RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
import os

CHROMA_PATH = "database"

print("Chargement du modèle ...")
embeddings_model = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
print("Modèle chargé !")

def process_and_store_text(content, source_id, is_html: bool = False):
    if not content.strip():
        return 0

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
        length_function=len,
        add_start_index=True
    )

    if is_html:
        headers_to_split_on = [
            ("h1", "Titre_Principal"),
            ("h2", "Sous_titre"),
            ("h3", "Section"),
        ]
        html_splitter = HTMLHeaderTextSplitter(headers_to_split_on=headers_to_split_on)
        header_splits = html_splitter.split_text(content)
        final_chunks = text_splitter.split_documents(header_splits)
    else:
        final_chunks = text_splitter.create_documents([content])
    
    for chunk in final_chunks:
        chunk.metadata["source"] = source_id

    vector_db = Chroma.from_documents(
        documents=final_chunks,
        embedding=embeddings_model, 
        persist_directory=CHROMA_PATH
    )
    
    return len(final_chunks)

def inspect_database():
    if not os.path.exists(CHROMA_PATH):
        return {"status": "error", "message": "Le dossier database n'existe pas."}
        
    try:
        embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
        vector_db = Chroma(persist_directory=CHROMA_PATH, embedding_function=embeddings)
        
        collection = vector_db._collection
        count = collection.count()
        
        if count == 0:
            return {"status": "success", "total_chunks": 0, "message": "La base est vide."}
            
        peek_data = collection.peek(limit=5)
        
        samples = []
        for i in range(len(peek_data['documents'])):
            samples.append({
                "source": peek_data['metadatas'][i]['source'],
                "texte": peek_data['documents'][i][:150] if len(peek_data['documents'][i]) > 150 else peek_data['documents'][i]
            })
            
        return {
            "status": "success",
            "total_chunks_en_memoire": count,
            "apercu_des_donnees": samples
        }
        
    except Exception as e:
        return {"status": "error", "message": f"Erreur de lecture : {str(e)}"}