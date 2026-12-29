import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboardStats().then(setStats).catch((err) => setError(err.message));
  }, []);

  const cards = stats ? [
    ["Total Reports", stats.total, "blue"],
    ["Lost Items", stats.lost, "orange"],
    ["Found Items", stats.found, "green"],
    ["Open Reports", stats.open, "purple"],
    ["Returned Items", stats.returned, "teal"],
  ] : [];

  return (
    <main className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Campus overview</p><h1>Dashboard</h1></div>
      </div>
      {error && <div className="alert error">{error}</div>}
      <section className="stats-grid">
        {cards.map(([label, value, color]) => (
          <article className={`stat-card ${color}`} key={label}>
            <span>{label}</span><strong>{value}</strong>
          </article>
        ))}
      </section>
    </main>
  );
}
