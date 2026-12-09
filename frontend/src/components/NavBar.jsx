
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    logout();
    closeMenu();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className={`navbar-container ${menuOpen ? "menu-open" : ""}`}>

        {/* Brand */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon">✳</span>
          <span>CookBook</span>
        </Link>

        {/* Hamburger Button */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Main Navigation */}
        <nav id="main-navigation" className="nav-links">

          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/recipes" onClick={closeMenu}>
            Recipes
          </NavLink>

          <NavLink to="/favourites" onClick={closeMenu}>
            Favourites
          </NavLink>

          {isAuthenticated && (
            <>
              <NavLink to="/my-recipes" onClick={closeMenu}>
                My Recipes
              </NavLink>

              <NavLink to="/add-recipe" onClick={closeMenu}>
                Add Recipe
              </NavLink>
            </>
          )}

        </nav>

        {/* Account Actions */}
        <div className="nav-actions">

          {isAuthenticated ? (
            <>
              {user?.role === "admin" ? (
                <Link
                  to="/admin"
                  className="nav-dashboard-link"
                  onClick={closeMenu}
                >
                  Admin Dashboard
                </Link>
              ) : (
                <Link
                  to="/dashboard"
                  className="nav-dashboard-link"
                  onClick={closeMenu}
                >
                  Dashboard
                </Link>
              )}

              <span className="nav-user">
                Hello, {user?.name}
              </span>

              <button
                className="btn btn-secondary nav-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="nav-login"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="btn btn-primary nav-register"
                onClick={closeMenu}
              >
                Join CookBook
              </Link>
            </>
          )}

        </div>

      </div>
    </header>
  );
}

export default Navbar;
