# Install Missing Dependencies

## Quick Fix

The error shows that `pandas` is not installed. Install the missing packages with:

```bash
# Make sure you're in the project root directory
cd "C:\Users\Yashaswini.TG\Documents\AI Project\doc_summarizer_langchain"

# Activate virtual environment
.\venv\Scripts\activate

# Install missing packages
pip install pandas openpyxl xlrd
```

Or install all dependencies from requirements.txt:

```bash
cd backend
pip install -r requirements.txt
```

## After Installation

1. **Stop the backend server** (if running) - Press `Ctrl + C`
2. **Restart the backend server:**
   ```bash
   cd backend
   uvicorn app:app --reload --port 8001
   ```

The server should now start without errors!

