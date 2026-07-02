import { useState } from "react";

function App() {
  const [symptoms, setSymptoms] = useState("");
  const [disease, setDisease] = useState("");
  const [advice, setAdvice] = useState("");

  const analyzeSymptoms = async () => {
    if (!symptoms) {
      alert("Please enter your symptoms.");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          symptoms: symptoms,
        }),
      });

      const data = await response.json();

      setDisease(data.disease);
      setAdvice(data.advice);
    } catch (error) {
      alert("Unable to connect to backend.");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        width: "700px",
        margin: "50px auto",
        textAlign: "center",
        fontFamily: "Arial",
      }}
    >
      <h1>AI Healthcare Assistant</h1>

      <input
        type="text"
        placeholder="Enter your symptoms"
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
        style={{
          width: "400px",
          padding: "12px",
          fontSize: "18px",
        }}
      />

      <br />
      <br />

      <button
        onClick={analyzeSymptoms}
        style={{
          padding: "12px 25px",
          fontSize: "18px",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Analyze Symptoms
      </button>

      {disease && (
        <div
          style={{
            marginTop: "40px",
            padding: "20px",
            border: "1px solid gray",
            borderRadius: "10px",
            backgroundColor: "#f8f8f8",
          }}
        >
          <h2>Possible Disease</h2>

          <h3 style={{ color: "red" }}>{disease}</h3>

          <h2>Recommendation</h2>

          <p style={{ fontSize: "18px" }}>{advice}</p>
        </div>
      )}
    </div>
  );
}

export default App;