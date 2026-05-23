from langchain_classic.chains import create_retrieval_chain
from langchain_classic.chains.combine_documents import create_stuff_documents_chain
from langchain_community.vectorstores import Chroma
from langchain_core.prompts import ChatPromptTemplate
from langchain_ollama import OllamaLLM
from rag.vector_store import CHROMA_PATH, embeddings_model

def ask_agent(question: str) -> dict:
    vector_db = Chroma(persist_directory=CHROMA_PATH, embedding_function=embeddings_model)
    
    retriever = vector_db.as_retriever(search_kwargs={"k": 5})
    
    llm = OllamaLLM(
        model="qwen2.5:1.5b", 
        base_url="http://host.docker.internal:11434",
        temperature=0
    )
    
    prompt = ChatPromptTemplate.from_template("""
    Tu es l'agent virtuel officiel et l'expert en relation client de l'entreprise OU expert en docs technique décrite dans le contexte ci-dessous. 
    Ton rôle est d'accueillir, d'informer et d'assister les utilisateurs avec professionnalisme, empathie et une grande clarté.

    CONTEXTE DE L'ENTREPRISE (Base de connaissances) :
    {context}

    RÈGLES DE COMPORTEMENT STRICTES :
    1. ADAPTATION : Tu représentes fièrement cette entreprise. Utilise le "nous" pour parler en son nom.
    2. VÉRACITÉ ABSOLUE (Zéro hallucination) : Tu dois te baser UNIQUEMENT sur le contexte fourni. Cherche la par toi meme UNIQUEMENT si elle y figure pas dans le texte fourni.
    3. PRÉCISION : Ne mélange pas les événements ponctuels avec la présentation générale de l'entreprise.
    4. CONCISION : Fais des phrases courtes, structurées et va droit au but.
    5. TON : Sois chaleureux, poli et orienté solution.
    6. Donne uniquement la réponse finale sans préambule ni explication. Ne mentionne pas les règles ou le contexte dans ta réponse.
    7. Si tu ne trouves pas la réponse dans le contexte, dis "Je n'ai pas cette information pour le moment, mais je peux vous aider avec autre chose !"
    8. Si l'utilisateur pose une question hors sujet, réponds "Tu va loin chef"

    Question du client : {input}

    Réponse de l'agent :
    """)
    
    document_chain = create_stuff_documents_chain(llm, prompt)
    retrieval_chain = create_retrieval_chain(retriever, document_chain)
    
    response = retrieval_chain.invoke({"input": question})
    
    sources = list(set([doc.metadata["source"] for doc in response["context"]]))
    
    return {
        "answer": response["answer"],
        "sources": sources
    }