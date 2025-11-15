import { useState } from "react";
import { Button } from "@/components/ui/button";

const API = "https://brandmensionapp.onrender.com";

export default function Sentiment() {
  const [sentiment, setSentiment] = useState("positive");
  const [data, setData] = useState([]);

  const fetchSentiment = async () => {
    const res = await fetch(`${API}/api/mentions/sentiment/${sentiment}`);
    setData(await res.json());
  };

  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold">Search by Sentiment</h2>

      <select
        className="border p-2 rounded"
        value={sentiment}
        onChange={(e) => setSentiment(e.target.value)}
      >
        <option>positive</option>
        <option>neutral</option>
        <option>negative</option>
      </select>

      <Button onClick={fetchSentiment}>Search</Button>

      <div className="bg-white p-4 rounded shadow max-h-80 overflow-auto">
        {data.map(m => (
          <div key={m.id} className="border-b py-2">
            {m.sentiment.toUpperCase()} — {m.content}
          </div>
        ))}
      </div>
    </div>
  );
}
