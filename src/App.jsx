import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DatasetList from "./pages/DatasetList";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Navbar />

        <Routes>
          {/* MAIN DASHBOARD = DATASET SELECT */}
          <Route path="/" element={<DatasetList />} />

          {/* DATASET WORKSPACE */}
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}
