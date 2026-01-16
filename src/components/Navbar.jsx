import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b">
      <div className="max-w-md mx-auto px-4 py-3 flex justify-end">
        <Link
          to="/"
          className="text-sm font-medium text-blue-600 hover:text-blue-700 transition"
        >
          Beranda
        </Link>
      </div>
    </nav>
  );
}
