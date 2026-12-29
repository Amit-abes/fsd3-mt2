import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const loadItems = async () => {
    try {
      setItems(await getItems({ search, reportType, category }));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { loadItems(); }, [search, reportType, category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this item report?")) return;
    try {
      await deleteItem(id);
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <div className="page-heading"><div><p className="eyebrow">Search the campus</p><h1>Browse Items</h1></div></div>
      {error && <div className="alert error">{error}</div>}
      <section className="filters">
        <input placeholder="Search by item name..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
          <option value="">All report types</option><option>Lost</option><option>Found</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].map((value) =>
            <option key={value}>{value}</option>)}
        </select>
      </section>
      <ItemList items={items} onDelete={handleDelete} />
    </main>
  );
}
