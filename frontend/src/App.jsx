import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/report" element={<ReportItem />} />
        <Route path="/browse" element={<BrowseItems />} />
        <Route path="/items/:id" element={<ItemDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <footer>
        <span>Student: Your Name</span>
        <span>Roll Number: Your Roll Number</span>
      </footer>
    </div>
  );
}
