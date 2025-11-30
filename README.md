# AI-Powered Document Intelligence Platform
## For NBFC Data Engineering Team

A full-stack AI-powered document summarization and question-answering system built with LangChain, FastAPI, and React. This platform enables intelligent processing of financial documents including loan applications, regulatory compliance documents, financial reports, and more.

## Features

- 📄 **Multi-Format Document Support**: PDF, Word (.docx, .doc), PowerPoint (.pptx, .ppt), Excel (.xlsx, .xls)
- 🤖 **AI-Powered Summarization**: Generate concise summaries using GPT-3.5-turbo
- 💬 **Interactive Q&A**: Ask questions and get precise answers from document content
- 🔍 **Intelligent Search**: Vector-based semantic search using FAISS
- 🎨 **Modern UI**: React-based responsive web interface
- ⚡ **Fast Processing**: Efficient document processing with LangChain RAG

## Technology Stack

- **Backend**: FastAPI, LangChain, OpenAI GPT-3.5-turbo, FAISS
- **Frontend**: React 19, Vite
- **Document Processing**: PyPDF2, python-docx, python-pptx, pandas, openpyxl

## Quick Start

### Prerequisites

- Python 3.13+
- Node.js and npm
- OpenAI API key

### Backend Setup

```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/Mac:
source venv/bin/activate

pip install -r requirements.txt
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

## Usage

1. **Upload Document**: Select and upload a PDF, Word, PowerPoint, or Excel file (auto-uploads on selection)
2. **Generate Summary**: Click "Summarize Document" to get an AI-generated summary
3. **Ask Questions**: Type questions about the document content and get instant answers

## Project Structure

```
doc_summarizer_langchain/
├── backend/
│   ├── app.py              # FastAPI backend application
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Main React component
│   │   └── App.css         # Styling
│   └── package.json        # Frontend dependencies
└── README.md               # This file
```

## API Endpoints

- `POST /upload` - Upload and process a document
- `POST /summarize` - Generate document summary
- `POST /ask` - Ask questions about the document

## License

Internal use - NBFC Data Engineering Team

## Contact

Data Engineering Team

