import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Booking from "../pages/Booking";
import Confirm from "../pages/Confirm";
import Success from "../pages/Success";
import AdminScan from "../pages/AdminScan";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* USER */}
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/confirm" element={<Confirm />} />
        <Route path="/success" element={<Success />} />

        {/* ADMIN */}
        <Route path="/admin-scan" element={<AdminScan />} />

        {/* FALLBACK */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center">
              <h1 className="text-xl font-bold">404 - Page Not Found</h1>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
