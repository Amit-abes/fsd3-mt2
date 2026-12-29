import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { getItemById, updateItem, deleteItem } from "../services/item.service";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("Open");
  const [error, setError] = useState("");

  useEffect(() => {
    getItemById(id).then((data) => { setItem(data); setStatus(data.status); })
      .catch((err) => setError(err.message));
  }, [id]);

  const handleStatusUpdate = async () => {
    try {
      setItem(await updateItem(id, { status }));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this item report?")) return;
    try {
      await deleteItem(id);
      navigate("/browse");
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) return <main className="page"><div className="alert error">{error}</div></main>;
  if (!item) return <main className="page"><div className="empty-state">Loading item...</div></main>;

  return (
    <main className="page">
      <button className="back-button" type="button" onClick={() => navigate("/browse")}>&larr; Back to browse</button>
      <section className="details-card">
        <div className="details-header">
          <div><p className="eyebrow">{item.category}</p><h1>{item.itemName}</h1></div>
          <StatusBadge status={item.status} />
        </div>
        <p className="details-description">{item.description}</p>
        <dl className="details-grid">
          <div><dt>Report Type</dt><dd>{item.reportType}</dd></div>
          <div><dt>Location</dt><dd>{item.location}</dd></div>
          <div><dt>Report Date</dt><dd>{new Date(item.reportDate).toLocaleDateString()}</dd></div>
          <div><dt>Student Name</dt><dd>{item.studentName}</dd></div>
          <div><dt>Roll Number</dt><dd>{item.rollNumber}</dd></div>
          <div><dt>Contact Email</dt><dd>{item.contactEmail}</dd></div>
        </dl>
        <div className="status-controls">
          <label>Update status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Open</option><option>Claimed</option><option>Returned</option>
            </select>
          </label>
          <button className="primary-button" type="button" onClick={handleStatusUpdate}>Update Status</button>
          <button className="danger-button" type="button" onClick={handleDelete}>Delete Report</button>
        </div>
      </section>
    </main>
  );
}
