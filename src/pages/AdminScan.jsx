import { useState } from "react";

export default function AdminScan() {
  const [qrText, setQrText] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleScan = () => {
    try {
      const data = JSON.parse(qrText);

      if (!data.bookingId || !data.expiredAt) {
        setError("Format QR tidak valid");
        setResult(null);
        return;
      }

      if (Date.now() > data.expiredAt) {
        setError("QR EXPIRED ❌");
        setResult(null);
        return;
      }

      setResult(data);
      setError("");
    } catch {
      setError("QR tidak bisa dibaca");
      setResult(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow p-5">

        <h1 className="text-lg font-bold text-center mb-4">
          Admin Scan QR
        </h1>

        <textarea
          rows="6"
          placeholder="Paste isi QR Code di sini"
          className="w-full border rounded-lg p-2 text-sm mb-3"
          value={qrText}
          onChange={(e) => setQrText(e.target.value)}
        />

        <button
          onClick={handleScan}
          className="w-full bg-blue-600 text-white py-2 rounded-xl font-semibold"
        >
          Scan QR
        </button>

        {error && (
          <p className="text-red-600 text-sm mt-3 text-center">
            {error}
          </p>
        )}

        {result && (
          <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-3 text-sm">
            <p className="font-bold text-green-700 mb-2">QR VALID ✅</p>
            <p><b>ID:</b> {result.bookingId}</p>
            <p><b>Layanan:</b> {result.layanan}</p>
            <p><b>Lokasi:</b> {result.lokasi}</p>
            <p><b>Jam:</b> {result.jam}</p>
          </div>
        )}
      </div>
    </div>
  );
}
