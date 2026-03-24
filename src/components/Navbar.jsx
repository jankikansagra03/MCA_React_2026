import { useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Collapse from 'bootstrap/js/dist/collapse';
import { useAuth } from '../context/useAuth';

const NavigationBar = () => {
    const collapseRef = useRef(null);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    useEffect(() => {
        const collapseElement = collapseRef.current;
        if (!collapseElement) {
            return;
        }

        const isMobile = window.innerWidth < 992;
        if (isMobile && collapseElement.classList.contains('show')) {
            const collapseInstance = Collapse.getOrCreateInstance(collapseElement);
            collapseInstance.hide();
        }
    }, [location.pathname]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navLinkClass = ({ isActive }) =>
        `nav-link px-3 py-2 rounded-pill fw-500 ${isActive
            ? 'text-white'
            : 'text-slate-600'
        }`;

    const navLinkStyle = ({ isActive }) => ({
        fontSize: '0.9rem',
        transition: 'all 0.3s ease',
        background: isActive ? 'var(--sh-gradient-primary)' : 'transparent',
        ...(isActive ? { boxShadow: '0 2px 12px rgba(99, 102, 241, 0.3)' } : {})
    });

    const userInitial = user ? (user.firstName?.[0] || user.email?.[0] || 'U').toUpperCase() : '';

    return (
        <header className="sticky-top" style={{ zIndex: 1040 }}>
            {/* Gradient Accent Strip */}
            <div className="gradient-strip" />

            {/* Top Info Bar */}
            <div style={{ background: 'var(--sh-slate-900)' }} className="d-none d-sm-block">
                <div className="container py-2">
                    <div className="d-flex justify-content-between align-items-center">
                        <small className="text-white" style={{ opacity: 0.85, fontSize: '0.8rem', letterSpacing: '0.3px' }}>
                            <i className="bi bi-truck me-2" />Free shipping on orders above $100
                        </small>
                        <div className="d-flex align-items-center gap-3">
                            <Link to="/offers" className="text-decoration-none text-white small" style={{ opacity: 0.85, fontSize: '0.8rem', transition: 'opacity 0.3s' }}>
                                <i className="bi bi-tag me-1" />Offers
                            </Link>
                            <Link to="/contact" className="text-decoration-none text-white small" style={{ opacity: 0.85, fontSize: '0.8rem', transition: 'opacity 0.3s' }}>
                                <i className="bi bi-headset me-1" />Support
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navbar */}
            <nav
                className="navbar navbar-expand-lg border-bottom"
                style={{
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: '1px solid rgba(99, 102, 241, 0.08)'
                }}
            >
                <div className="container py-1 py-lg-2">
                    <Link to="/" className="navbar-brand d-flex align-items-center gap-2 text-decoration-none" style={{ transition: 'transform 0.3s ease' }}>
                        <span
                            className="d-inline-flex align-items-center justify-content-center rounded-circle text-white"
                            style={{
                                width: '36px',
                                height: '36px',
                                background: 'var(--sh-gradient-primary)',
                                boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)',
                                fontSize: '1rem'
                            }}
                        >
                            <i className="bi bi-shop" />
                        </span>
                        <span className="fw-800 fs-5 gradient-text">ShopHub</span>
                    </Link>

                    <button
                        className="navbar-toggler border-0"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#basic-navbar-nav"
                        aria-controls="basic-navbar-nav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                        style={{ boxShadow: 'none' }}
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="basic-navbar-nav" ref={collapseRef}>
                        {/* Search */}
                        <form className="d-flex flex-grow-1 mx-lg-4 my-3 my-lg-0" role="search">
                            <div className="input-group" style={{ borderRadius: 'var(--sh-radius-sm)', overflow: 'hidden', border: '2px solid var(--sh-slate-200)', transition: 'all 0.3s ease' }}>
                                <span className="input-group-text bg-white border-0" style={{ paddingLeft: '1rem' }}>
                                    <i className="bi bi-search" style={{ color: 'var(--sh-indigo)' }} />
                                </span>
                                <input
                                    type="search"
                                    placeholder="Search products..."
                                    className="form-control border-0"
                                    aria-label="Search"
                                    style={{ boxShadow: 'none', padding: '0.5rem 1rem' }}
                                />
                            </div>
                        </form>

                        {/* Nav Links - mobile only */}
                        <ul className="navbar-nav gap-1 flex-wrap my-2 d-lg-none">
                            <li className="nav-item">
                                <NavLink to="/" className={navLinkClass} style={navLinkStyle} end>Home</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/shop" className={navLinkClass} style={navLinkStyle}>Shop</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/offers" className={navLinkClass} style={navLinkStyle}>Offers</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/about" className={navLinkClass} style={navLinkStyle}>About</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/contact" className={navLinkClass} style={navLinkStyle}>Contact</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/faq" className={navLinkClass} style={navLinkStyle}>FAQ</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/category" className={navLinkClass} style={navLinkStyle}>Category</NavLink>
                            </li>
                        </ul>

                        <hr className="d-lg-none my-2" style={{ borderColor: 'var(--sh-slate-200)' }} />

                        {/* Auth Section */}
                        {user ? (
                            <>
                                {/* ── Mobile: flat list (no dropdown) ── */}
                                <div className="d-lg-none mb-3">
                                    <div className="d-flex align-items-center gap-3 p-3 rounded-3 mb-2" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.08))' }}>
                                        {user.profilePic ? (
                                            <img src={user.profilePic} alt={user.firstName} className="rounded-circle" style={{ width: '40px', height: '40px', objectFit: 'cover', border: '2px solid var(--sh-indigo)' }} />
                                        ) : (
                                            <span className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-700" style={{ width: '40px', height: '40px', background: 'var(--sh-gradient-primary)', fontSize: '1rem', flexShrink: 0 }}>
                                                {userInitial}
                                            </span>
                                        )}
                                        <div>
                                            <div className="fw-700" style={{ fontSize: '0.92rem', color: 'var(--sh-slate-800)' }}>{user.firstName} {user.lastName}</div>
                                            <div style={{ fontSize: '0.78rem', color: 'var(--sh-slate-500)' }}>{user.email}</div>
                                        </div>
                                    </div>
                                    <div className="list-group list-group-flush">
                                        {[
                                            { to: '/dashboard', icon: 'bi-grid', label: 'My Dashboard', color: 'var(--sh-indigo)' },
                                            { to: '/profile', icon: 'bi-person', label: 'View Profile', color: 'var(--sh-violet)' },
                                            { to: '/change-password', icon: 'bi-key', label: 'Change Password', color: 'var(--sh-amber)' },
                                            { to: '/cart', icon: 'bi-cart3', label: 'Cart', color: 'var(--sh-emerald)' },
                                            { to: '/wishlist', icon: 'bi-heart', label: 'Wishlist', color: 'var(--sh-rose)' },
                                            { to: '/saved-addresses', icon: 'bi-geo-alt', label: 'Saved Addresses', color: 'var(--sh-sky)' },
                                        ].map(item => (
                                            <Link key={item.to} to={item.to} className="list-group-item list-group-item-action border-0 d-flex align-items-center gap-2 py-2 px-2" style={{ fontSize: '0.88rem', background: 'transparent' }}>
                                                <i className={`bi ${item.icon}`} style={{ color: item.color, width: '20px' }} />{item.label}
                                            </Link>
                                        ))}
                                        <button onClick={handleLogout} className="list-group-item list-group-item-action border-0 d-flex align-items-center gap-2 py-2 px-2" style={{ fontSize: '0.88rem', color: 'var(--sh-rose)', background: 'transparent' }}>
                                            <i className="bi bi-box-arrow-right" style={{ width: '20px' }} />Logout
                                        </button>
                                    </div>
                                </div>

                                {/* ── Desktop: dropdown ── */}
                                <div className="dropdown ms-lg-3 d-none d-lg-block">
                                    <button
                                        className="btn d-flex align-items-center gap-2 dropdown-toggle p-1 pe-3"
                                        type="button"
                                        data-bs-toggle="dropdown"
                                        data-bs-auto-close="true"
                                        aria-expanded="false"
                                        style={{ borderRadius: '50px', border: '2px solid var(--sh-slate-200)', background: 'white', transition: 'all 0.3s ease' }}
                                    >
                                        {user.profilePic ? (
                                            <img src={user.profilePic} alt={user.firstName} className="rounded-circle" style={{ width: '32px', height: '32px', objectFit: 'cover' }} />
                                        ) : (
                                            <span className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-700" style={{ width: '32px', height: '32px', background: 'var(--sh-gradient-primary)', fontSize: '0.85rem' }}>
                                                {userInitial}
                                            </span>
                                        )}
                                        <span className="fw-600" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>{user.firstName}</span>
                                    </button>

                                    <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2 py-2" style={{ borderRadius: 'var(--sh-radius-md)', minWidth: '220px', animation: 'fadeInUp 0.2s ease' }}>
                                        <li className="px-3 py-2 mb-1">
                                            <div className="fw-700" style={{ fontSize: '0.92rem', color: 'var(--sh-slate-800)' }}>{user.firstName} {user.lastName}</div>
                                            <div style={{ fontSize: '0.78rem', color: 'var(--sh-slate-500)' }}>{user.email}</div>
                                        </li>
                                        <li><hr className="dropdown-divider my-1" /></li>
                                        <li><Link className="dropdown-item py-2 px-3 d-flex align-items-center gap-2" to="/dashboard" style={{ fontSize: '0.88rem' }}><i className="bi bi-grid" style={{ color: 'var(--sh-indigo)', width: '20px' }} />My Dashboard</Link></li>
                                        <li><Link className="dropdown-item py-2 px-3 d-flex align-items-center gap-2" to="/profile" style={{ fontSize: '0.88rem' }}><i className="bi bi-person" style={{ color: 'var(--sh-violet)', width: '20px' }} />View Profile</Link></li>
                                        <li><Link className="dropdown-item py-2 px-3 d-flex align-items-center gap-2" to="/change-password" style={{ fontSize: '0.88rem' }}><i className="bi bi-key" style={{ color: 'var(--sh-amber)', width: '20px' }} />Change Password</Link></li>
                                        <li><hr className="dropdown-divider my-1" /></li>
                                        <li><Link className="dropdown-item py-2 px-3 d-flex align-items-center gap-2" to="/cart" style={{ fontSize: '0.88rem' }}><i className="bi bi-cart3" style={{ color: 'var(--sh-emerald)', width: '20px' }} />Cart</Link></li>
                                        <li><Link className="dropdown-item py-2 px-3 d-flex align-items-center gap-2" to="/wishlist" style={{ fontSize: '0.88rem' }}><i className="bi bi-heart" style={{ color: 'var(--sh-rose)', width: '20px' }} />Wishlist</Link></li>
                                        <li><Link className="dropdown-item py-2 px-3 d-flex align-items-center gap-2" to="/saved-addresses" style={{ fontSize: '0.88rem' }}><i className="bi bi-geo-alt" style={{ color: 'var(--sh-sky)', width: '20px' }} />Saved Addresses</Link></li>
                                        <li><hr className="dropdown-divider my-1" /></li>
                                        <li><button className="dropdown-item py-2 px-3 d-flex align-items-center gap-2" onClick={handleLogout} style={{ fontSize: '0.88rem', color: 'var(--sh-rose)' }}><i className="bi bi-box-arrow-right" style={{ width: '20px' }} />Logout</button></li>
                                    </ul>
                                </div>
                            </>
                        ) : (
                            /* ── Not logged in: Login/Register buttons ── */
                            <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 ms-lg-3 mb-3 mb-lg-0">
                                <Link
                                    to="/login"
                                    className="btn btn-gradient-outline px-4 text-center"
                                    style={{ fontSize: '0.88rem', borderRadius: '50px', padding: '0.5rem 1.25rem' }}
                                >
                                    <i className="bi bi-person me-1" />Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="btn btn-gradient px-4 text-center"
                                    style={{ fontSize: '0.88rem', borderRadius: '50px', padding: '0.55rem 1.25rem' }}
                                >
                                    <i className="bi bi-person-plus me-1" />Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Desktop-only Navigation Links Bar */}
            <nav
                className="d-none d-lg-block border-bottom"
                style={{
                    background: 'rgba(255, 255, 255, 0.96)',
                    backdropFilter: 'blur(10px)',
                    borderBottom: '1px solid rgba(0,0,0,0.04)'
                }}
            >
                <div className="container py-1">
                    <ul className="navbar-nav flex-row gap-2 flex-wrap">
                        <li className="nav-item">
                            <NavLink to="/" className={navLinkClass} style={navLinkStyle} end>Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/shop" className={navLinkClass} style={navLinkStyle}>Shop</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/offers" className={navLinkClass} style={navLinkStyle}>Offers</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/about" className={navLinkClass} style={navLinkStyle}>About</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/contact" className={navLinkClass} style={navLinkStyle}>Contact</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/faq" className={navLinkClass} style={navLinkStyle}>FAQ</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink to="/category" className={navLinkClass} style={navLinkStyle}>Category</NavLink>
                        </li>
                    </ul>
                </div>
            </nav>
        </header>
    );
};

export default NavigationBar;
