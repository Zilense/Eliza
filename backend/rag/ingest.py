import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse
import io
from pypdf import PdfReader


def crawl_website(base_url: str, max_pages: int = 10) -> list:
    visited_urls = set()
    scraped_data = []
    
    urls_to_visit = [base_url]

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
    }

    while urls_to_visit and len(visited_urls) < max_pages:
        current_url = urls_to_visit.pop(0)
        
        if current_url in visited_urls:
            continue
            
        try:
            response = requests.get(current_url, headers=headers, timeout=5)
            if 'text/html' not in response.headers.get('Content-Type', ''):
                continue

            soup = BeautifulSoup(response.text, 'html.parser')
            visited_urls.add(current_url)

            for element in soup(["script", "style", "nav", "footer", "header"]):
                element.extract()
            text = ' '.join(soup.get_text(separator=' ').split())
            
            if text:
                scraped_data.append({"url": current_url, "content": text})
                print(f"Scrappé {len(scraped_data)}: {current_url}")

            for link in soup.find_all('a', href=True):
                full_url = urljoin(current_url, link['href'])
                full_url = full_url.split('#')[0] 
                
                if full_url.startswith(base_url) and full_url not in visited_urls and full_url not in urls_to_visit:
                    urls_to_visit.append(full_url)

        except Exception as e:
            print(f" Erreur sur {current_url} : {e}")
            continue

    return scraped_data

def parse_pdf(file_bytes: bytes) -> str:
    try:
        pdf_file = io.BytesIO(file_bytes)
        reader = PdfReader(pdf_file)
        
        extracted_text = ""
        for page in reader.pages:
            text = page.extract_text()
            if text:
                extracted_text += text + "\n"
                
        cleaned_text = ' '.join(extracted_text.split())
        
        if not cleaned_text:
            return "Erreur : Le PDF semble vide ou est composé uniquement d'images"
            
        return cleaned_text
        
    except Exception as e:
        return f"Erreur lors de la lecture du PDF : {str(e)}"