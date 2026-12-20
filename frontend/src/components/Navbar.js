
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';


function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const [user, setUser] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');

        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch {
                localStorage.removeItem('user');
            }
        }
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setUser(null);
        setMenuOpen(false);
        navigate('/login');
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="findit-navbar">
            <div className="navbar-container">

                {/* Logo */}
                <Link to="/" className="findit-logo" onClick={closeMenu}>
                    <i class="fa-solid fa-magnifying-glass-location "></i>
                    <span>Find<span className="logo-highlight">It</span></span>
                </Link>

                {/* Mobile Toggle */}
                <button
                    className="navbar-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                {/* Navigation */}
                <div className={`navbar-content ${menuOpen ? 'menu-open' : ''}`}>

                    <div className="navbar-links">
                        <Link to="/" onClick={closeMenu}>Home</Link>
                        <Link to="/LostItems" onClick={closeMenu}>Lost Items</Link>
                        <Link to="/FoundItems" onClick={closeMenu}>Found Items</Link>
                        <Link to="/ReportItem" onClick={closeMenu}>Report Item</Link>

                        {user && (
                            <Link to="/my-reports" onClick={closeMenu}>
                                My Reports
                            </Link>
                        )}
                    </div>

                    {/* Authentication */}
                    <div className="navbar-actions">

                        {user ? (
                            <>
                                <span className="welcome-user">
                                    Hello, {user.name}
                                </span>

                                <button
                                    className="logout-btn"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="login-btn"
                                    onClick={closeMenu}
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/signup"
                                    className="signup-btn"
                                    onClick={closeMenu}
                                >
                                    Get Started
                                </Link>
                            </>
                        )}

                    </div>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
