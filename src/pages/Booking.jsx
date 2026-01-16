import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Booking() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/success");
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-blue-100 px-3 py-6 flex justify-center">
        <div className="w-full max-w-md bg-white rounded-xl shadow p-6 pb-8">
          
          {/* HEADER */}
          <div className="flex flex-col items-center mb-6">
            <h2 className="text-base font-semibold mb-4 text-gray-800">
              Form Booking Pengambilan KTM
            </h2>

            <img
              src="/logo.png"
              alt="BSI"
              className="h-12 object-contain"
            />
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            
            {/* DATA MAHASISWA */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-700">
                Data Mahasiswa
              </h3>

              <div>
                <label className="block text-sm mb-1 text-gray-600">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  className="w-full border rounded-lg px-4 py-2
                             focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-gray-600">
                  NIM
                </label>
                <input
                  type="text"
                  required
                  className="w-full border rounded-lg px-4 py-2
                             focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-gray-600">
                  Prodi
                </label>
                <input
                  type="text"
                  required
                  className="w-full border rounded-lg px-4 py-2
                             focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-gray-600">
                  Nomor WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  placeholder="08xxxxxxxxxx"
                  className="w-full border rounded-lg px-4 py-2
                             focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm mb-1 text-gray-600">
                  Tanggal Pengambilan
                </label>
                <input
                  type="date"
                  required
                  className="w-full border rounded-lg px-4 py-2
                             focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            {/* DIVIDER */}
            <div className="my-6 border-t"></div>

            {/* ACTION */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl
                           font-semibold text-sm
                           hover:bg-blue-700 active:scale-[0.99]
                           transition"
              >
                Lanjutkan
              </button>
            </div>

          </form>
        </div>
      </div>
    </>
  );
}
