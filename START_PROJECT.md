# Step-by-Step Guide to Start Your Project

## Prerequisites Check

Before starting, ensure you have:
- ✅ Python 3.13+ installed
- ✅ Node.js and npm installed
- ✅ OpenAI API key in `.env` file (located in `backend/` folder)
- ✅ Virtual environment activated (if using venv)

---

## Step 1: Start the Backend Server

### Option A: Using Virtual Environment (Recommended)

1. **Open a Terminal/Command Prompt**

2. **Navigate to the project directory:**
   ```bash
   cd "C:\Users\Yashaswini.TG\Documents\AI Project\doc_summarizer_langchain"
   ```

3. **Activate the virtual environment:**
   ```bash
   .\venv\Scripts\activate
   ```
   You should see `(venv)` in your terminal prompt.

4. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

5. **Start the FastAPI server:**
   ```bash
   uvicorn app:app --reload --port 8001
   ```

6. **Verify the backend is running:**
   - You should see output like: `Uvicorn running on http://127.0.0.1:8001`
   - Open your browser and go to: `http://127.0.0.1:8001/docs`
   - You should see the FastAPI Swagger documentation page

### Option B: Using Python directly (if venv not working)

1. **Navigate to backend directory:**
   ```bash
   cd "C:\Users\Yashaswini.TG\Documents\AI Project\doc_summarizer_langchain\backend"
   ```

2. **Start the server:**
   ```bash
   python -m uvicorn app:app --reload --port 8001
   ```

**Keep this terminal window open!** The backend server needs to keep running.

---

## Step 2: Start the Frontend Server

### Open a NEW Terminal/Command Prompt Window

1. **Navigate to the project directory:**
   ```bash
   cd "C:\Users\Yashaswini.TG\Documents\AI Project\doc_summarizer_langchain"
   ```

2. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

3. **Install dependencies (if not already installed):**
   ```bash
   npm install
   ```
   *Note: This may take a few minutes the first time. Skip if node_modules already exists.*

4. **Start the frontend development server:**
   ```bash
   npm run dev
   ```

5. **Verify the frontend is running:**
   - You should see output like: `Local: http://localhost:5173`
   - The terminal will show the local URL where your app is running

**Keep this terminal window open too!** The frontend server needs to keep running.

---

## Step 3: Access Your Application

1. **Open your web browser**

2. **Navigate to:**
   ```
   http://localhost:5173
   ```

3. **You should see the Document Summarizer interface**

---

## Step 4: Test Your Application

### Test Document Upload:

1. **Click "Choose File" or the file input**
2. **Select a test document** (PDF, Word, or PowerPoint file)
3. **Click "Upload"**
4. **Wait for the success message**: "File uploaded successfully!"

### Test Summarization:

1. **After uploading a document, click "Summarize Document"**
2. **Wait for the AI to process** (this may take 10-30 seconds)
3. **You should see a summary appear in the Summary box**

### Test Question-Answering:

1. **Type a question** in the input field (e.g., "What is this document about?")
2. **Click "Ask"**
3. **Wait for the response** (may take 10-30 seconds)
4. **You should see the answer appear in the Answer box**

---

## Troubleshooting

### Backend Issues:

**Problem: "Module not found" error**
- **Solution**: Make sure virtual environment is activated and install dependencies:
  ```bash
  .\venv\Scripts\activate
  pip install fastapi uvicorn langchain-openai langchain-community faiss-cpu PyPDF2 python-docx python-pptx python-dotenv
  ```

**Problem: "OPENAI_API_KEY not found" error**
- **Solution**: Create a `.env` file in the `backend/` folder with:
  ```
  OPENAI_API_KEY=your_actual_api_key_here
  ```

**Problem: Port 8001 already in use**
- **Solution**: Use a different port:
  ```bash
  uvicorn app:app --reload --port 8002
  ```
  Then update `frontend/vite.config.js` to point to port 8002.

### Frontend Issues:

**Problem: "npm: command not found"**
- **Solution**: Install Node.js from https://nodejs.org/

**Problem: Port 5173 already in use**
- **Solution**: Vite will automatically use the next available port (5174, 5175, etc.)

**Problem: "Cannot connect to backend"**
- **Solution**: 
  1. Make sure backend is running on port 8001
  2. Check `frontend/vite.config.js` has the correct proxy configuration
  3. Check browser console for errors (F12)

### General Issues:

**Problem: CORS errors in browser console**
- **Solution**: The FastAPI backend needs CORS middleware. Check if `app.py` has CORS configured.

**Problem: Slow responses**
- **Solution**: This is normal for AI processing. OpenAI API calls can take 10-30 seconds depending on document size.

---

## Quick Reference

### Backend Commands:
```bash
# Activate venv
.\venv\Scripts\activate

# Start backend
cd backend
uvicorn app:app --reload --port 8001
```

### Frontend Commands:
```bash
# Install dependencies (first time only)
cd frontend
npm install

# Start frontend
npm run dev
```

### URLs:
- **Backend API**: http://127.0.0.1:8001
- **Backend Docs**: http://127.0.0.1:8001/docs
- **Frontend App**: http://localhost:5173

---

## Stopping the Servers

To stop the servers:
1. **Backend**: Press `Ctrl + C` in the backend terminal
2. **Frontend**: Press `Ctrl + C` in the frontend terminal

---

## Next Steps After Testing

Once everything is working:
1. Test with different document types (PDF, Word, PowerPoint)
2. Test with different document sizes
3. Try various questions to test the Q&A functionality
4. Review the generated summaries for accuracy

---

**Note**: Both servers must be running simultaneously for the application to work properly. The frontend communicates with the backend through API calls.

