import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useState, useRef, useEffect } from "react";
import { AuthContext } from "../auth/AuthContext";
import BLogo from "../assets/BLogo.png";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const isHomePage = location.pathname === "/";

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      logout();
      navigate("/");
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="dashboard">
      <img src={BLogo} alt="Logo" className="logo" />

      <nav className="nav-links">
        {user ? (
          <>
            <Link to="/">Home</Link>
            <Link to="/admin">Admin</Link>
            <Link to="/events">Events</Link>
            <Link to="/gallery">Gallery</Link>

            {/* Profile Dropdown */}
            <div className="profile-dropdown" ref={dropdownRef}>
              <span
                className="profile-btn"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                Profile ▾
              </span>

              {showDropdown && (
                <div className="dropdown-menu">
                  <Link
                    to="/edit-profile"
                    onClick={() => setShowDropdown(false)}
                  >
                    Update Profile
                  </Link>

                  <Link
                    to="/profile"
                    onClick={() => setShowDropdown(false)}
                  >
                    View Profile
                  </Link>
                </div>
              )}
            </div>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            {!isHomePage && <Link to="/">Home</Link>}
            <Link to="/admin">Admin</Link>
            <Link to="/login">User Login</Link>
            <Link to="/donor">Donor Login</Link>
            <Link to="/events">Events</Link>
            <Link to="/gallery">Gallery</Link>
          </>
        )}
      </nav>
    </div>
  );
}

export default Navbar;