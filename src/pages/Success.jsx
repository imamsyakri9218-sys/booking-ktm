import { useMemo } from "react";

/**
 * QR GENERATOR SEDERHANA (SVG)
 * TANPA LIBRARY — AMAN, STABIL
 */
function SimpleQR({ value, size = 180 }) {
  const encoded = encodeURIComponent(value);
  const src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}`;

  return (
    <img
      src={src}
      alt="QR Booking"
      width={size}
      height={size}
      className="mx-auto"
    />
  );
}

export default function Success() {
  const qrValue = useMemo(() => {
    return JSON.stringify({
      bookingId: "KTM-2311512031-170126",
      layanan: "Pengambilan KTM",
      lokasi: "Gedung Rektorat",
      jam: "09.00 - 10.00 WIB",
      expiredAt: Date.now() + 60 * 60 * 1000, // 1 jam
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-sm rounded-2xl shadow p-6 text-center">
        {/* ICON */}
        <div className="w-14 h-14 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
          <span className="text-green-600 text-2xl">✔</span>
        </div>

        <h1 className="text-lg font-bold text-green-700">
          Booking Berhasil
        </h1>

        <p className="text-sm text-gray-500 mt-1 mb-4">
          Simpan QR Code ini untuk pengambilan KTM
        </p>

        {/* QR */}
        <div className="mb-4">
          <SimpleQR value={qrValue} />
        </div>

        {/* INFO */}
        <div className="bg-gray-50 rounded-lg p-3 text-sm text-left mb-4">
          <p><b>Layanan:</b> Pengambilan KTM</p>
          <p><b>Lokasi:</b> Gedung Rektorat</p>
          <p><b>Jam:</b> 09.00 - 10.00 WIB</p>
        </div>

        {/* DOWNLOAD */}
        <a
          href={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
            qrValue
          )}`}
          download
          className="block w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-semibold mb-3"
        >
          Download QR Code
        </a>

        {/* WA */}
        <a
          href={`https://wa.me/628xxxxxxxxxx?text=${encodeURIComponent(
            "QR Booking KTM:\n" + qrValue
          )}`}
          target="_blank"
          rel="noreferrer"
          className="block w-full bg-green-600 text-white py-2 rounded-lg text-sm font-semibold mb-2"
        >
          Kirim ke WhatsApp
        </a>

        <a
          href="/"
          className="block w-full border py-2 rounded-lg text-sm"
        >
          Kembali ke Beranda
        </a>
      </div>
    </div>
  );
}
  