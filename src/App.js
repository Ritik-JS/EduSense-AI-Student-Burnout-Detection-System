import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/burnoutguard-dark";
import Auth from "./pages/burnoutguard-auth";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </BrowserRouter>
  );
}