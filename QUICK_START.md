# Quick Start Guide - Document Summarizer

## 🚀 Start Your Project in 2 Simple Steps

---

## ✅ STEP 1: Start Backend Server

**Open Terminal/Command Prompt #1**

```bash
# Navigate to project folder
cd "C:\Users\Yashaswini.TG\Documents\AI Project\doc_summarizer_langchain"

# Activate virtual environment
.\venv\Scripts\activate

# Go to backend folder
cd backend

# Start the server
uvicorn app:app --reload --port 8001
```

**✅ Success Check:**
- You should see: `Uvicorn running on http://127.0.0.1:8001`
- Open browser: http://127.0.0.1:8001/docs (should show API documentation)

**⚠️ Keep this terminal open!**

---

## ✅ STEP 2: Start Frontend Server

**Open a NEW Terminal/Command Prompt #2**

```bash
# Navigate to project folder
cd "C:\Users\Yashaswini.TG\Documents\AI Project\doc_summarizer_langchain"

# Go to frontend folder
cd frontend

# Start the frontend (first time: npm install)
npm run dev
```

**✅ Success Check:**
- You should see: `Local: http://localhost:5173`
- Open browser: http://localhost:5173 (should show your app)

**⚠️ Keep this terminal open too!**

---

## 🎯 STEP 3: Test Your Application

1. **Open browser**: http://localhost:5173
2. **Upload a document** (PDF, Word, or PowerPoint)
3. **Click "Summarize Document"** - Wait 10-30 seconds
4. **Ask a question** - Type a question and click "Ask"

---

## 📋 Checklist

- [ ] Backend server running on port 8001
- [ ] Frontend server running on port 5173
- [ ] Can access http://localhost:5173 in browser
- [ ] Can upload a document
- [ ] Can generate summary
- [ ] Can ask questions

---

## 🛑 To Stop Servers

Press `Ctrl + C` in both terminal windows

---

## ❌ Common Issues

**Backend won't start?**
- Check if `.env` file exists in `backend/` folder with `OPENAI_API_KEY=your_key`
- Make sure port 8001 is not already in use

**Frontend won't start?**
- Run `npm install` in the `frontend/` folder first
- Check if Node.js is installed: `node --version`

**Can't connect to backend?**
- Make sure backend is running first
- Check browser console (F12) for errors

---

**For detailed instructions, see: START_PROJECT.md**

