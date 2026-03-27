import { Link } from "react-router-dom";
import { FaGlobe } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-yellow-600 text-white shadow-md">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-8 py-4">

        <h2 className="text-2xl font-bold flex items-center gap-2">
          <FaGlobe className="text-black text-2xl" />
          Country Explorer
        </h2>

        {/* Links */}
        <div className="flex gap-4 mt-2 md:mt-0">
          <Link
            to="/"
            className="px-3 py-2 rounded hover:bg-yellow-500 transition"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="px-3 py-2 rounded hover:bg-yellow-500 transition"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="px-3 py-2 rounded hover:bg-yellow-500 transition"
          >
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;