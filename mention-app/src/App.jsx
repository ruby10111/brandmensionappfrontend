import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

import Ingest from "./pages/Ingest";
import BrandMentions from "./pages/BrandMentions";
import Sentiment from "./pages/Sentiment";
import Spikes from "./pages/Spikes";
import AllMentions from "./pages/AllMentions";
import Hourly from "./pages/Hourly";
import LiveStream from "./pages/LiveStream";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex">
        <Sidebar />

        <div className="flex-1 p-6 bg-gray-100 min-h-screen">
          <Routes>
            <Route path="/ingest" element={<Ingest />} />
            <Route path="/brand" element={<BrandMentions />} />
            <Route path="/sentiment" element={<Sentiment />} />
            <Route path="/spikes" element={<Spikes />} />
            <Route path="/all" element={<AllMentions />} />
            <Route path="/hourly" element={<Hourly />} />
            <Route path="/live" element={<LiveStream />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
