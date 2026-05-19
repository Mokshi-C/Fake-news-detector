import { useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:5000/predict";

function App() {
  const [news, setNews] = useState("");
  const [prediction, setPrediction] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (news.trim() === "") {
      setPrediction("");
      setError("Please paste a news article first.");
      return;
    }

    setLoading(true);
    setPrediction("");
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          news,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed.");
      }

      setPrediction(data.prediction);
    } catch (error) {
      console.error(error);
      setError("Could not reach the prediction server. Start Flask with: python app.py");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="main">
      <div className="glass-card">
        <h1>Fake News Detector</h1>

        <p className="subtitle">AI Powered News Verification System</p>

        <textarea
          placeholder="Paste your news article here..."
          value={news}
          onChange={(event) => setNews(event.target.value)}
        />

        <button onClick={handlePredict} disabled={loading}>
          {loading ? "Analyzing..." : "Analyze News"}
        </button>

        {error && <div className="error-box">{error}</div>}

        {prediction && (
          <div className={`result-box ${prediction.includes("REAL") ? "real" : "fake"}`}>
            {prediction === "REAL NEWS" ? "REAL NEWS" : "FAKE NEWS"}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
