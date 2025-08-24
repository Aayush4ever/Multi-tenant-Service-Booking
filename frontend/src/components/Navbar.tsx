import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../features/auth/useRedux";
import { doLogout } from "../features/auth/authSlice";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    dispatch(doLogout());
    navigate("/login");
    setIsOpen(false);
  };

  const handleLinkClick = () => setIsOpen(false);

  // ✅ Determine dashboard path based on role
  const dashboardPath =
    user?.role === "provider" ? "/provider/dashboard" : "/dashboard";

  return (
    <nav className="bg-white shadow-md border-b border-gray-100 fixed w-full z-20 top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" onClick={handleLinkClick}>
            <div className="w-10 h-10 bg-indigo-600 text-white flex items-center justify-center rounded-lg font-bold text-lg shadow-md">
              SB
            </div>
            <span className="text-xl font-semibold text-gray-800">SkillBridge</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            {user && user.role === "customer" && (
              <Link
                to={dashboardPath} // Booking history
                className="text-gray-700 hover:text-indigo-600 font-medium"
                onClick={handleLinkClick}
              >
                Booking History
              </Link>
            )}

            {user && user.role === "provider" && (
              <Link
                to={dashboardPath} // Provider dashboard
                className="text-gray-700 hover:text-indigo-600 font-medium"
                onClick={handleLinkClick}
              >
                Dashboard
              </Link>
            )}

            <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium" onClick={handleLinkClick}>
              Contact
            </Link>

            {!user ? (
              <>
                <Link to="/login" className="px-4 py-2 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm" onClick={handleLinkClick}>
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                  onClick={handleLinkClick}
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 shadow-sm"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-100">
          <div className="px-4 py-4 space-y-4">
            {user && user.role === "customer" && (
              <Link
                to={dashboardPath}
                className="block text-gray-700 hover:text-indigo-600 font-medium"
                onClick={handleLinkClick}
              >
                Booking History
              </Link>
            )}

            {user && user.role === "provider" && (
              <Link
                to={dashboardPath}
                className="block text-gray-700 hover:text-indigo-600 font-medium"
                onClick={handleLinkClick}
              >
                Dashboard
              </Link>
            )}

            <Link to="/contact" className="block text-gray-700 hover:text-indigo-600 font-medium" onClick={handleLinkClick}>
              Contact
            </Link>

            {!user ? (
              <>
                <Link to="/login" className="block px-4 py-2 rounded-md text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm" onClick={handleLinkClick}>
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-2 rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                  onClick={handleLinkClick}
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600 shadow-sm"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}