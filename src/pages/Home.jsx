import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-3">
      
      {/* CARD UTAMA */}
      <div className="w-full bg-blue-50 rounded-xl p-5 shadow-lg
                      md:max-w-4xl md:p-8">
        
        {/* LOGO */}
        <div className="flex justify-center mb-4">
          <img
            src="/logo.png"
            alt="Logo"
            className="h-10"
          />
        </div>

        {/* HERO */}
        <div className="text-left">
          <h1 className="text-2xl font-bold text-gray-800 mb-3
                         md:text-3xl">
            Booking Pengambilan <br />
            Kartu Tanda Mahasiswa
          </h1>

          <p className="text-sm text-gray-600 mb-5
                        md:text-base">
            Pesan jadwal pengambilan KTM secara online <br />
            tanpa perlu antre di kampus
          </p>

          <Link
            to="/booking"
            className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg shadow
                       hover:bg-blue-700 md:inline-block md:w-auto md:px-6"
          >
            Booking Sekarang
          </Link>
        </div>

        {/* CARA BOOKING */}
        <div className="mt-10">
          <h2 className="font-semibold text-gray-800 mb-4">
            Cara Booking Pengambilan KTM
          </h2>

          <div className="space-y-3 md:grid md:grid-cols-3 md:gap-4 md:space-y-0">
            
            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold mb-1 text-sm">
                Isi Form Booking
              </h3>
              <p className="text-xs text-gray-600">
                Lengkapi data diri dan pilih jadwal pengambilan KTM
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold mb-1 text-sm">
                Konfirmasi Jadwal
              </h3>
              <p className="text-xs text-gray-600">
                Periksa kembali data dan jadwal sebelum mengirim permohonan
              </p>
            </div>

            <div className="bg-white rounded-lg p-4 shadow">
              <h3 className="font-semibold mb-1 text-sm">
                Datang & Ambil KTM
              </h3>
              <p className="text-xs text-gray-600">
                Datang ke kampus sesuai jadwal untuk mengambil KTM
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
