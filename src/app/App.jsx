import { Routes, Route } from "react-router-dom";
import HorizontalShell from "../components/horizontal/HorizontalShell.jsx";
import Admin from "../pages/Admin.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HorizontalShell />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  );
}
