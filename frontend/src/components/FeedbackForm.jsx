import { useState } from "react";

export default function FeedbackForm() {
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async () => {
    if (!feedback.trim()) {
      alert("Please enter feedback");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: feedback }),
      });

      if (!response.ok) {
        throw new Error("Failed to save feedback");
      }

      setStatus("✅ Feedback saved successfully");
      setFeedback("");
    } catch (error) {
      console.error(error);
      setStatus("❌ Error saving feedback. Check backend.");
    }
  };

  return (
    <div>
      <h3>Submit Feedback</h3>

      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter user feedback"
        rows="4"
        style={{ width: "100%" }}
      />

      <br />

      <button onClick={handleSubmit} style={{ marginTop: "10px" }}>
        Submit
      </button>

      {status && <p>{status}</p>}
    </div>
  );
}