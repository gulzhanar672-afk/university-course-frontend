"use client";

import { useState } from "react";
import { apiFetch } from "../lib/api";

const MAX_LENGTH = 2000;

// AI туслах: API key-г frontend мэдэхгүй, зөвхөн backend-ийн /ai/ask руу хандана
export default function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const ask = async () => {
    if (!question.trim()) {
      setError("Асуултаа оруулна уу");
      return;
    }
    setLoading(true);
    setError("");
    setAnswer("");
    try {
      const data = await apiFetch("/ai/ask", {
        method: "POST",
        body: JSON.stringify({ question })
      });
      setAnswer(data.answer);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2>AI туслах</h2>
      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        maxLength={MAX_LENGTH}
        rows={4}
        style={{ width: "100%" }}
        placeholder="Жишээ: Mobile programming хичээлийн сургалтын зорилгыг санал болгооч"
      />
      <p className="muted">{question.length} / {MAX_LENGTH}</p>
      <button type="button" onClick={ask} disabled={loading}>
        {loading ? "Хариулт хүлээж байна..." : "Асуух"}
      </button>

      {error && <p className="error">{error}</p>}
      {answer && (
        <div>
          <h3>Хариулт</h3>
          <p style={{ whiteSpace: "pre-wrap" }}>{answer}</p>
          <p className="muted">AI-ийн хариулт алдаатай байж болно. Чухал мэдээллийг баталгаажуулна уу.</p>
        </div>
      )}
    </section>
  );
}
