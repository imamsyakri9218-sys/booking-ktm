import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function Confirm() {
  const navigate = useNavigate();
  const [agree, setAgree] = useState(false);

  const data = JSON.parse(localStorage.getItem("bookingData"));

  if (!data) {
    navigate("/booking");
    return null;
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-blue-100 px-3 py-4 flex justify-center">
        <div className="w-full max-w-md">

          {/* HEADER */}
          <div className="bg-white rounded-xl shadow p-4 mb-4 flex items-center gap-3">
            <button
              onClick={() => navigate("/booking")}
              className="text-xl font-bold"
            >
              ←
            </button>
            <h1 className="font-semibold text-base">
              Review Booking
            </h1>
          </div>

          {/* CARD 1 — DETAIL LAYANAN */}
          <div className="bg-white rounded-xl shadow p-4 mb-4 space-y-2 text-sm">
            <div>
              Lokasi : <b>Gedung Rektorat</b>
            </div>
            <div>
              Tanggal : <b>{data.tanggal}</b>
            </div>
            <div>
              Jam : <b>09.00 – 10.00</b>
            </div>
            <div>
              Layanan : <b>Pengambilan KTM</b>
            </div>
          </div>

          {/* CARD 2 — DATA MAHASISWA */}
          <div className="bg-white rounded-xl shadow p-4 mb-4 text-sm relative">
            <button
              onClick={() => navigate("/booking")}
              className="absolute top-4 right-4 text-blue-600 text-xs"
            >
              Edit
            </button>

            <div className="space-y-2">
              <div>
                Nama : <b>{data.nama}</b>
              </div>
              <div>
                NIM : <b>{data.nim}</b>
              </div>
              <div>
                No. HP : <b>{data.wa}</b>
              </div>
            </div>
          </div>

          {/* CARD 3 — BIAYA */}
          <div className="bg-white rounded-xl shadow p-4 mb-4 text-sm space-y-2">
            <div className="flex justify-between">
              <span>Biaya Layanan</span>
              <span><b>Rp 0</b></span>
            </div>
            <div className="flex justify-between">
              <span>Biaya Admin</span>
              <span><b>Rp 0</b></span>
            </div>

            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Total</span>
              <span>Rp 0</span>
            </div>
          </div>

          {/* CHECKBOX */}
          <div className="flex items-start gap-2 text-xs mb-4">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mt-1"
            />
            <p>
              Saya menyetujui syarat & ketentuan
            </p>
          </div>

          {/* BUTTON */}
          <button
            disabled={!agree}
            onClick={() => {
              localStorage.removeItem("bookingData");
              navigate("/success");
            }}
            className={`w-full py-3 rounded-xl font-semibold text-white
              ${agree ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-300 cursor-not-allowed"}
            `}
          >
            Confirm Booking
          </button>

        </div>
      </div>
    </>
  );
}
