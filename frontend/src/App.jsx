import React, { useState } from "react";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [summary, setSummary] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [isUploaded, setIsUploaded] = useState(false);

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setFileName(selectedFile.name);
    setUploadStatus("Uploading...");
    setLoading(true);
    setIsUploaded(false);
    setSummary("");
    setAnswer("");

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Upload failed");
      }
      
      const data = await res.json();
      setUploadStatus("✓ Uploaded successfully!");
      setIsUploaded(true);
    } catch (err) {
      console.error(err);
      setUploadStatus(`✗ Error: ${err.message}`);
      setIsUploaded(false);
    }
    setLoading(false);
  };

  const handleSummarize = async () => {
    if (!isUploaded) {
      alert("Please upload a document first!");
      return;
    }
    setLoading(true);
    setSummary("");
    try {
      const formData = new FormData();
      formData.append("query", "Summarize the document");

      const res = await fetch("/api/summarize", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Summarization failed");
      }
      const data = await res.json();
      setSummary(data.summary);
    } catch (err) {
      console.error(err);
      alert(`Error: ${err.message}`);
    }
    setLoading(false);
  };

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) {
      alert("Please enter a question first!");
      return;
    }
    if (!isUploaded) {
      alert("Please upload a document first!");
      return;
    }
    setLoading(true);
    setAnswer("");
    try {
      const formData = new FormData();
      formData.append("question", question);

      const res = await fetch("/api/ask", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Question answering failed");
      }
      const data = await res.json();
      setAnswer(data.answer);
      setQuestion("");
    } catch (err) {
      console.error(err);
      alert(`Error: ${err.message}`);
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <div className="container">
        <div className="header">
          <h1>
            <span className="icon">📄</span>
            AI Document Intelligence
          </h1>
          <p className="subtitle">Upload, Summarize & Ask Questions</p>
        </div>

        <div className="card">
          <div className="upload-section">
            <label htmlFor="file-upload" className="file-upload-label">
              <div className="upload-icon">📤</div>
              <div className="upload-text">
                {fileName ? fileName : "Choose a file to upload"}
              </div>
              <div className="upload-hint">PDF, Word, PowerPoint, or Excel</div>
            </label>
            <input
              id="file-upload"
              type="file"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
              className="file-input"
              disabled={loading}
            />
            {uploadStatus && (
              <div className={`upload-status ${isUploaded ? "success" : "error"}`}>
                {uploadStatus}
              </div>
            )}
          </div>

          <div className="actions">
            <button
              onClick={handleSummarize}
              disabled={loading || !isUploaded}
              className="btn btn-primary"
            >
              {loading ? (
                <>
                  <span className="spinner"></span> Processing...
                </>
              ) : (
                <>
                  <span>✨</span> Generate Summary
                </>
              )}
            </button>
          </div>

          {summary && (
            <div className="result-box summary-box">
              <div className="result-header">
                <h2>📋 Document Summary</h2>
              </div>
              <div className="result-content">
                <p>{summary}</p>
              </div>
            </div>
          )}

          <div className="qa-section">
            <form onSubmit={handleAsk} className="qa-form">
              <div className="input-wrapper">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask a question about the document..."
                  className="question-input"
                  disabled={loading || !isUploaded}
                />
                <button
                  type="submit"
                  disabled={loading || !isUploaded || !question.trim()}
                  className="btn btn-ask"
                >
                  {loading ? (
                    <span className="spinner"></span>
                  ) : (
                    "🔍 Ask"
                  )}
                </button>
              </div>
            </form>
          </div>

          {answer && (
            <div className="result-box answer-box">
              <div className="result-header">
                <h2>💡 Answer</h2>
              </div>
              <div className="result-content">
                <p>{answer}</p>
              </div>
            </div>
          )}
        </div>

        <div className="footer">
          <p>Powered by LangChain & OpenAI GPT-3.5</p>
        </div>
      </div>
    </div>
  );
}

export default App;
 