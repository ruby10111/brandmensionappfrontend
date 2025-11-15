import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const linkClasses =
    "block p-3 rounded hover:bg-gray-200 transition font-medium";

  return (
    <div className="w-60 bg-white shadow-md h-screen p-4 space-y-2">
      <h2 className="text-xl font-bold mb-4">Mention Tracker</h2>

      <NavLink to="/ingest" className={linkClasses}>Ingest Mention</NavLink>
      <NavLink to="/brand" className={linkClasses}>Brand Mentions</NavLink>
      <NavLink to="/sentiment" className={linkClasses}>Sentiment Search</NavLink>
      <NavLink to="/spikes" className={linkClasses}>Spike Alerts</NavLink>
      <NavLink to="/all" className={linkClasses}>All Mentions</NavLink>
      <NavLink to="/hourly" className={linkClasses}>Hourly Counts</NavLink>
      <NavLink to="/live" className={linkClasses}>Live Stream</NavLink>
    </div>
  );
}
