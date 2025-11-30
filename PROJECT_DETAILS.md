# Document Summarizer with LangChain - Project Details

## Problem Statement

In today's information-driven world, professionals and students frequently encounter large documents (PDFs, Word documents, PowerPoint presentations) that require significant time and effort to read and understand. Manually extracting key information, generating summaries, and finding answers to specific questions from lengthy documents is:

- **Time-consuming**: Reading through entire documents to find relevant information
- **Inefficient**: Difficult to quickly grasp the main points of complex documents
- **Error-prone**: Risk of missing important details when manually summarizing
- **Limited scalability**: Not feasible to process multiple documents quickly

There is a clear need for an intelligent system that can:
- Automatically extract and process text from various document formats
- Generate concise, accurate summaries of document content
- Enable users to ask questions and get precise answers based on document content
- Provide an intuitive, user-friendly interface for document interaction

## Solution Overview

This project is a **full-stack AI-powered document summarization and question-answering system** built with modern web technologies and LangChain framework. The solution addresses the problem by providing:

### Key Features

1. **Multi-Format Document Support**
   - PDF files (using PyPDF2)
   - Microsoft Word documents (.docx, .doc) using python-docx
   - PowerPoint presentations (.pptx, .ppt) using python-pptx

2. **Intelligent Document Processing**
   - Automatic text extraction from uploaded documents
   - Text chunking using RecursiveCharacterTextSplitter (1000 characters per chunk with 200 character overlap)
   - Vector embeddings generation using OpenAI Embeddings
   - FAISS vector store for efficient document retrieval

3. **AI-Powered Summarization**
   - Automatic document summarization using GPT-3.5-turbo
   - Context-aware summaries based on document content
   - Retrieval-Augmented Generation (RAG) for accurate results

4. **Interactive Question-Answering**
   - Users can ask questions about the uploaded document
   - Answers are generated using RetrievalQA chain with LangChain
   - Responses are based on relevant document sections retrieved from the vector store

5. **Modern Web Interface**
   - React-based frontend with Vite for fast development
   - Beautiful, responsive UI with glassmorphism design
   - Real-time feedback and loading states
   - RESTful API integration

### Technical Architecture

**Backend (FastAPI)**
- FastAPI framework for high-performance API endpoints
- LangChain for orchestration of LLM workflows
- OpenAI GPT-3.5-turbo for text generation
- OpenAI Embeddings for vector representations
- FAISS for efficient similarity search
- File processing libraries (PyPDF2, python-docx, python-pptx)

**Frontend (React + Vite)**
- React 19 for modern UI components
- Vite for fast development and building
- Proxy configuration for seamless API communication
- Responsive design with modern CSS

**Workflow**
1. User uploads a document through the web interface
2. Backend extracts text from the document based on file type
3. Text is split into manageable chunks
4. Chunks are converted to embeddings and stored in FAISS vector store
5. User requests summary or asks a question
6. System retrieves relevant document chunks using vector similarity
7. GPT-3.5-turbo generates response based on retrieved context
8. Response is displayed to the user

### Benefits

- **Time Savings**: Get document summaries in seconds instead of reading for hours
- **Accuracy**: AI-powered extraction ensures no important details are missed
- **Accessibility**: Easy-to-use web interface requires no technical knowledge
- **Scalability**: Can process documents of various sizes efficiently
- **Flexibility**: Supports multiple document formats commonly used in professional settings

## GitHub Link

**Note**: This project is currently not initialized as a Git repository. To create a GitHub repository:

1. Initialize git repository:
   ```bash
   git init
   ```

2. Create a `.gitignore` file to exclude:
   - `venv/` directory
   - `node_modules/` directory
   - `__pycache__/` directories
   - `.env` file (containing API keys)
   - `*.pyc` files

3. Create a GitHub repository and push:
   ```bash
   git add .
   git commit -m "Initial commit: Document Summarizer with LangChain"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

**Once the repository is created, the GitHub link will be:**
`https://github.com/<your-username>/doc_summarizer_langchain`

---

## Setup Instructions

### Prerequisites
- Python 3.13+
- Node.js and npm
- OpenAI API key

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install fastapi uvicorn langchain-openai langchain-community faiss-cpu PyPDF2 python-docx python-pptx python-dotenv
```

Create a `.env` file in the backend directory:
```
OPENAI_API_KEY=your_api_key_here
```

Run the backend:
```bash
uvicorn app:app --reload --port 8001
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The application will be available at `http://localhost:5173`

