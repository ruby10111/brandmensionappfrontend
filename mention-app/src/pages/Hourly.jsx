import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const API = "https://brandmensionapp.onrender.com";

export default function Hourly() {
  const [brand, setBrand] = useState("");
  const [data, setData] = useState([]);

  const load = async () => {
    if (!brand.trim()) {
      alert("Please enter a brand name.");
      return;
    }

    const res = await fetch(`${API}/api/mentions/${brand}/hourly`);
    const obj = await res.json();

    // Convert the Map<Instant, Long> to array entries
    setData(Object.entries(obj));
  };

  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold">Hourly Mention Counts</h2>

      <div className="flex gap-2">
        <Input
          placeholder="Brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
        <Button onClick={load}>Load</Button>
      </div>

      <div className="bg-white p-4 rounded shadow max-h-96 overflow-auto mt-4">
        {data.length === 0 && (
          <div className="text-gray-500">No data loaded yet.</div>
        )}

        {data.map(([time, count]) => (
          <div key={time} className="border-b py-2">
            <span className="font-medium">
              {new Date(time).toLocaleString()}
            </span>{" "}
            — <span className="text-blue-700">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
