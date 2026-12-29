import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

export default function ReportItem() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (item) => {
    setSubmitting(true);
    setMessage("");
    try {
      await createItem(item);
      navigate("/browse");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page">
      <div className="page-heading"><div><p className="eyebrow">Submit a report</p><h1>Report Item</h1></div></div>
      {message && <div className="alert error">{message}</div>}
      <ItemForm onSubmit={handleSubmit} submitting={submitting} />
    </main>
  );
}
