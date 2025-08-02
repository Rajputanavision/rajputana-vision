import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-gradient-to-r from-[#121212] to-[#1a1a1a] text-white shadow-md py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo + Name */}
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-pink-500 text-transparent bg-clip-text">
            Rajputana Vision
          </div>
          <span className="ml-2 px-2 py-0.5 text-xs bg-purple-800 text-white rounded-full animate-pulse">
            Vision AI
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:text-pink-400 transition">Home</Link>
          <Link to="/features" className="hover:text-pink-400 transition">Features</Link>
          <Link to="/community" className="hover:text-pink-400 transition">Community</Link>
          <Link to="/login" className="hover:text-pink-400 transition">Login</Link>
          <Link to="/signup" className="bg-pink-600 hover:bg-pink-700 px-4 py-1.5 rounded-lg text-white transition">
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-2 px-4">
          <Link to="/" className="block hover:text-pink-400" onClick={toggleMenu}>Home</Link>
          <Link to="/features" className="block hover:text-pink-400" onClick={toggleMenu}>Features</Link>
          <Link to="/community" className="block hover:text-pink-400" onClick={toggleMenu}>Community</Link>
          <Link to="/login" className="block hover:text-pink-400" onClick={toggleMenu}>Login</Link>
          <Link to="/signup" className="block bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg" onClick={toggleMenu}>
          <Link
  to="/smartinterface"
  className="bg-[#8c2dff] hover:bg-[#6f1ad8] text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-[0_0_20px_#8c2dff80] transition-all"
>
  🧠 Smart Interface
</Link>
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;