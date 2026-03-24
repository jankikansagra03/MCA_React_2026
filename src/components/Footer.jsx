import { Link } from 'react-router-dom';

const Footer = () => {
    const linkStyle = {
        color: 'rgba(255,255,255,0.65)',
        transition: 'all 0.3s ease',
        fontSize: '0.9rem',
        textDecoration: 'none'
    };

    const socialBtnStyle = {
        width: '40px',
        height: '40px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        border: '1px solid rgba(255,255,255,0.15)',
        color: 'rgba(255,255,255,0.7)',
        transition: 'all 0.3s ease',
        textDecoration: 'none',
        fontSize: '1rem'
    };

    return (
        <footer style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1a1a3e 50%, #0f172a 100%)' }} className="text-light mt-5">
            {/* Gradient Top Strip */}
            <div style={{ height: '4px', background: 'var(--sh-gradient-primary)', backgroundSize: '200% 200%', animation: 'gradientShift 4s ease infinite' }} />

            <div className="container" style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>
                <div className="row g-4 pb-4">
                    {/* Brand Column */}
                    <div className="col-lg-4">
                        <Link to="/" className="text-decoration-none text-light d-inline-flex align-items-center mb-3 gap-2">
                            <span
                                className="d-inline-flex align-items-center justify-content-center rounded-circle text-white"
                                style={{
                                    width: '42px',
                                    height: '42px',
                                    background: 'var(--sh-gradient-primary)',
                                    boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
                                }}
                            >
                                <i className="bi bi-shop" style={{ fontSize: '1.1rem' }} />
                            </span>
                            <span className="fw-800 fs-5 gradient-text">ShopHub</span>
                        </Link>
                        <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: '1.8', fontSize: '0.9rem', maxWidth: '300px' }}>
                            Premium shopping experience with trusted products, secure checkout, and dedicated customer care.
                        </p>
                        <div className="d-flex gap-2 mt-3">
                            {[
                                { icon: 'bi-facebook', href: '#' },
                                { icon: 'bi-twitter-x', href: '#' },
                                { icon: 'bi-instagram', href: '#' },
                                { icon: 'bi-youtube', href: '#' }
                            ].map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    style={socialBtnStyle}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'var(--sh-gradient-primary)';
                                        e.currentTarget.style.borderColor = 'transparent';
                                        e.currentTarget.style.color = '#fff';
                                        e.currentTarget.style.transform = 'translateY(-3px)';
                                        e.currentTarget.style.boxShadow = '0 4px 15px rgba(99, 102, 241, 0.4)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                                        e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    <i className={`bi ${social.icon}`} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Company Links */}
                    <div className="col-6 col-md-4 col-lg-2">
                        <h6 className="text-uppercase small fw-700 mb-3" style={{ color: 'rgba(255,255,255,0.9)', letterSpacing: '1px', fontSize: '0.75rem' }}>Company</h6>
                        <ul className="list-unstyled d-flex flex-column gap-2">
                            <li><Link to="/about" style={linkStyle}>About</Link></li>
                            <li><Link to="/contact" style={linkStyle}>Contact</Link></li>
                            <li><Link to="/offers" style={linkStyle}>Offers</Link></li>
                            <li><Link to="/faq" style={linkStyle}>FAQ</Link></li>
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div className="col-6 col-md-4 col-lg-3">
                        <h6 className="text-uppercase small fw-700 mb-3" style={{ color: 'rgba(255,255,255,0.9)', letterSpacing: '1px', fontSize: '0.75rem' }}>Legal</h6>
                        <ul className="list-unstyled d-flex flex-column gap-2">
                            <li><Link to="/privacy-policy" style={linkStyle}>Privacy Policy</Link></li>
                            <li><Link to="/terms-and-conditions" style={linkStyle}>Terms & Conditions</Link></li>
                            <li><Link to="/forgot-password" style={linkStyle}>Account Recovery</Link></li>
                        </ul>
                    </div>

                    {/* Shop Links */}
                    <div className="col-md-4 col-lg-3">
                        <h6 className="text-uppercase small fw-700 mb-3" style={{ color: 'rgba(255,255,255,0.9)', letterSpacing: '1px', fontSize: '0.75rem' }}>Shop</h6>
                        <ul className="list-unstyled d-flex flex-column gap-2">
                            <li><Link to="/shop" style={linkStyle}>All Products</Link></li>
                            <li><Link to="/register" style={linkStyle}>Create Account</Link></li>
                            <li><Link to="/login" style={linkStyle}>Sign In</Link></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }} className="py-3">
                <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
                    <small style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>© 2026 ShopHub. All rights reserved.</small>
                    <small style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>Built for a premium and seamless shopping experience.</small>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
