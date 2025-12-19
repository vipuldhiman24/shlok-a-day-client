import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Daily from "./pages/Daily";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/daily" element={<Daily />} />
    </Routes>
  );
}
