import os
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from PyPDF2 import PdfReader
from docx import Document
import pptx
import pandas as pd
import io

# LangChain imports
from langchain_openai import ChatOpenAI, OpenAIEmbeddings
from langchain_community.vectorstores import FAISS
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain.chains import RetrievalQA

# Load environment variables
load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

if not OPENAI_API_KEY:
    raise ValueError("Please set the OPENAI_API_KEY in .env file")

# Initialize FastAPI
app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize LLM and embeddings
llm = ChatOpenAI(model="gpt-3.5-turbo", temperature=0.2)
embeddings = OpenAIEmbeddings()

# Global vectorstore (optional – can reset per upload)
vectorstore = None


# ---------- File Reader ----------
def read_file(file: UploadFile):
    ext = file.filename.split(".")[-1].lower()
    text = ""

    if ext == "pdf":
        pdf_reader = PdfReader(file.file)
        for page in pdf_reader.pages:
            text += page.extract_text() or ""

    elif ext in ["docx", "doc"]:
        doc = Document(file.file)
        for para in doc.paragraphs:
            text += para.text + "\n"

    elif ext in ["pptx", "ppt"]:
        presentation = pptx.Presentation(file.file)
        for slide in presentation.slides:
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    text += shape.text + "\n"

    elif ext in ["xlsx", "xls"]:
        # Read Excel file
        file_content = file.file.read()
        excel_file = io.BytesIO(file_content)
        
        try:
            # Try reading with openpyxl engine (for .xlsx)
            df = pd.read_excel(excel_file, engine='openpyxl', sheet_name=None)
        except:
            try:
                # Try reading with xlrd engine (for .xls)
                excel_file.seek(0)
                df = pd.read_excel(excel_file, engine='xlrd', sheet_name=None)
            except:
                raise ValueError("Unable to read Excel file. Please ensure it's a valid Excel file.")
        
        # Process all sheets
        for sheet_name, sheet_df in df.items():
            text += f"\n--- Sheet: {sheet_name} ---\n"
            # Convert DataFrame to string representation
            text += sheet_df.to_string(index=False) + "\n"
            # Also add a summary of the data
            text += f"\nSummary: {len(sheet_df)} rows, {len(sheet_df.columns)} columns\n"

    else:
        raise ValueError(f"Unsupported file type: {ext}. Supported formats: PDF, DOCX, PPTX, XLSX, XLS")

    return text


# ---------- Vectorstore Builder ----------
def build_vectorstore(text: str):
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
    docs = text_splitter.create_documents([text])
    store = FAISS.from_documents(docs, embeddings)
    return store


# ---------- Endpoints ----------

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    global vectorstore
    try:
        text = read_file(file)
        vectorstore = build_vectorstore(text)
        return JSONResponse({"message": f"File {file.filename} uploaded and processed"})
    except Exception as e:
        return JSONResponse({"error": str(e)}, status_code=500)


@app.post("/summarize")
async def summarize(query: str = Form("Summarize the document")):
    global vectorstore
    if vectorstore is None:
        return JSONResponse({"error": "No document uploaded yet"}, status_code=400)

    retriever = vectorstore.as_retriever()
    qa = RetrievalQA.from_chain_type(llm=llm, retriever=retriever)
    result = qa.invoke({"query": query})
    return JSONResponse({"summary": result["result"]})


@app.post("/ask")
async def ask_question(question: str = Form(...)):
    global vectorstore
    if vectorstore is None:
        return JSONResponse({"error": "No document uploaded yet"}, status_code=400)

    retriever = vectorstore.as_retriever()
    qa = RetrievalQA.from_chain_type(llm=llm, retriever=retriever)
    result = qa.invoke({"query": question})
    return JSONResponse({"answer": result["result"]})
 