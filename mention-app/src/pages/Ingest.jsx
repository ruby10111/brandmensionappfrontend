// src/pages/Ingest.jsx
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const API = "https://brandmensionapp.onrender.com";

export default function Ingest() {
  const { toast } = useToast();

  const [brand, setBrand] = useState("");
  const [source, setSource] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [datetimeLocal, setDatetimeLocal] = useState("");

  const submit = async () => {
    if (!brand || !source || !content || !datetimeLocal) {
      toast({
        title: "Missing Fields",
        description: "Brand, Source, Content, and Timestamp are required.",
        variant: "destructive",
      });
      return;
    }

    // convert datetime-local to ISO instant
    const iso = new Date(datetimeLocal).toISOString();

    const payload = {
      brand,
      source,
      author: author || null,
      content,
      timestamp: iso
    };

    try {
      const res = await fetch(`${API}/api/mentions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.text();
        throw new Error(body || "Failed to create mention");
      }

      toast({
        title: "Mention Created",
        description: `Brand: ${brand}`,
      });

      // Reset fields
      setBrand("");
      setSource("");
      setAuthor("");
      setContent("");
      setDatetimeLocal("");

    } catch (err) {
      toast({
        title: "Error",
        description: err.message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-3 max-w-xl">
      <h2 className="text-2xl font-bold">Create Mention</h2>

      <label className="block">
        <div className="text-sm font-medium">Brand *</div>
        <Input placeholder="e.g. Nike" value={brand} onChange={(e) => setBrand(e.target.value)} />
      </label>

      <label className="block">
        <div className="text-sm font-medium">Source *</div>
        <Input placeholder="e.g. twitter" value={source} onChange={(e) => setSource(e.target.value)} />
      </label>

      <label className="block">
        <div className="text-sm font-medium">Author</div>
        <Input placeholder="@author" value={author} onChange={(e) => setAuthor(e.target.value)} />
      </label>

      <label className="block">
        <div className="text-sm font-medium">Content *</div>
        <Input placeholder="mention text" value={content} onChange={(e) => setContent(e.target.value)} />
      </label>

      <label className="block">
        <div className="text-sm font-medium">Timestamp *</div>
        <input
          type="datetime-local"
          className="w-full border p-2 rounded"
          value={datetimeLocal}
          onChange={(e) => setDatetimeLocal(e.target.value)}
        />
        <div className="text-xs text-gray-500 mt-1">
          Local date/time is converted automatically to an ISO instant.
        </div>
      </label>

      <Button onClick={submit}>Submit</Button>
    </div>
  );
}
