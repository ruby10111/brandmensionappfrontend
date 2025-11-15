import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const API = "https://brandmensionapp.onrender.com";

export default function AllMentions() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await fetch(`${API}/api/mentions`);
    setData(await res.json());
  };

  const remove = async (id) => {
    await fetch(`${API}/api/mentions/${id}`, { method: "DELETE" });
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-4 h-screen flex flex-col space-y-4 bg-gray-100">
      <h2 className="text-2xl font-bold">All Mentions</h2>

      <div className="bg-white p-4 rounded shadow flex-1 overflow-auto">
        {data.length === 0 ? (
          <div className="text-gray-500">No mentions found.</div>
        ) : (
          data.map((m) => (
            <div
              key={m.id}
              className="flex flex-col md:flex-row md:items-center justify-between border-b py-2"
            >
              <div>
                <div className="text-sm text-gray-500">
                  {m.source} {m.author ? `· ${m.author}` : ""}
                </div>
                <div className="font-semibold">
                  {m.brand}{" "}
                  <span className="text-xs text-gray-400">
                    ({new Date(m.timestamp).toLocaleString()})
                  </span>
                </div>
                <div>{m.content}</div>
              </div>
              <div className="mt-2 md:mt-0">
                <Button variant="destructive" onClick={() => remove(m.id)}>
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
