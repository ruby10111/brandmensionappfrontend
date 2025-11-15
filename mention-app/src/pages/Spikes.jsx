import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const API = "https://brandmensionapp.onrender.com";

export default function Spikes() {
  const [data, setData] = useState([]);
  const { toast } = useToast();

  const load = async () => {
    try {
      const res = await fetch(`${API}/api/mentions/spikes`);

      if (!res.ok) {
        throw new Error("Failed to load spike alerts");
      }

      const json = await res.json();
      setData(json);

      toast({
        title: "Spike Alerts Loaded",
        description: `${json.length} alert(s) found.`,
      });

    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold">Spike Alerts</h2>

      <Button onClick={load}>Load Alerts</Button>

      <div className="bg-white p-4 rounded shadow max-h-80 overflow-auto">
        {data.length === 0 ? (
          <div className="text-gray-500">No alerts loaded yet.</div>
        ) : (
          data.map((s) => (
            <div key={s.timestamp} className="border-b py-2 text-red-600">
              <b>{s.brand}</b> — {s.message}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
