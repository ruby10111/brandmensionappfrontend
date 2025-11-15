import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const API = "https://brandmensionapp.onrender.com";

export default function BrandMentions() {
  const [brand, setBrand] = useState("");
  const [data, setData] = useState([]);

  const fetchBrand = async () => {
    if (!brand) return;
    const res = await fetch(`${API}/api/mentions/${brand}`);
    setData(await res.json());
  };

  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold">Brand Mentions</h2>

      <div className="flex gap-2">
        <Input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Brand" />
        <Button onClick={fetchBrand}>Search</Button>
      </div>

      <div className="bg-white p-4 rounded shadow max-h-80 overflow-auto">
        {data.map(m => (
          <div key={m.id} className="border-b py-2">
            <div className="text-xs text-gray-500">{m.source} {m.author ? `· ${m.author}` : ""}</div>
            <div className="font-semibold">{m.brand} <span className="text-xs text-gray-400">({new Date(m.timestamp).toLocaleString()})</span></div>
            <div>{m.content}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
