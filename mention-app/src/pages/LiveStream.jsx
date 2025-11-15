import { useEffect, useState, useRef } from "react";

const API = "https://brandmensionapp.onrender.com";

export default function LiveStream() {
  const [messages, setMessages] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState("");
  const evtRef = useRef(null);

  // Connect to SSE
  useEffect(() => {
    const connectSSE = () => {
      const evt = new EventSource(`${API}/live/stream`);
      evtRef.current = evt;

      evt.addEventListener("mention", (e) => {
        if (!e.data) return;
        try {
          const parsed = JSON.parse(e.data);
          setMessages((prev) => [parsed, ...prev]);
        } catch {
          console.warn("Invalid mention event:", e.data);
        }
      });

      evt.onerror = () => {
        console.warn("SSE connection lost. Reconnecting in 3s...");
        evt.close();
        setTimeout(connectSSE, 3000);
      };
    };

    connectSSE();

    return () => {
      if (evtRef.current) evtRef.current.close();
    };
  }, []);

  // Get unique brands dynamically
  const brands = [...new Set(messages.map((m) => m.brand))];

  // Auto-select first brand
  useEffect(() => {
    if (!selectedBrand && brands.length > 0) {
      setSelectedBrand(brands[0]);
    }
  }, [brands, selectedBrand]);

  // Filter messages for selected brand
  const filteredMessages = selectedBrand
    ? messages.filter((m) => m.brand === selectedBrand)
    : [];

  return (
    <div className="p-4 h-screen flex flex-col space-y-4 bg-gray-100">
      <h2 className="text-2xl font-bold">Live Stream (Real-Time Brand Mentions)</h2>

      {/* Brand dropdown */}
      {brands.length > 0 && (
        <div>
          <label htmlFor="brandSelect" className="mr-2 font-semibold">
            Select Brand:
          </label>
          <select
            id="brandSelect"
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="border rounded p-1"
          >
            {brands.map((b, i) => (
              <option key={i} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Mentions */}
      <div className="bg-white p-4 rounded shadow flex-1 overflow-auto">
        {filteredMessages.length === 0 ? (
          <div className="text-gray-500">
            {selectedBrand
              ? `Waiting for live mentions for ${selectedBrand}...`
              : "Select a brand to view mentions."}
          </div>
        ) : (
          filteredMessages.map((m, i) => (
            <div key={i} className="border-b py-2">
              <div className="font-bold text-blue-700">{m.brand}</div>
              <div className="text-gray-700">{m.content}</div>
              <div className="text-sm text-gray-500 mt-1">
                <b>Source:</b>{" "}
                <a href={m.source} target="_blank" rel="noreferrer">
                  {m.source}
                </a>{" "}
                &nbsp;&nbsp;
                {m.timestamp && (
                  <>
                    <b>Time:</b> {new Date(m.timestamp).toLocaleString()}
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
