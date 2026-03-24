import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { useCart } from '../context/useCart';
import PageHeader from '../components/PageHeader';

const Dashboard = () => {
    const { user } = useAuth();
    const { getCartCount } = useCart();

    const quickLinks = [
        { to: '/profile', icon: 'bi-person', label: 'View Profile', color: 'var(--sh-violet)', desc: 'Manage your personal info' },
        { to: '/change-password', icon: 'bi-key', label: 'Change Password', color: 'var(--sh-amber)', desc: 'Update your security' },
        { to: '/cart', icon: 'bi-cart3', label: 'Cart', color: 'var(--sh-emerald)', desc: `${getCartCount()} items in cart` },
        { to: '/wishlist', icon: 'bi-heart', label: 'Wishlist', color: 'var(--sh-rose)', desc: 'Your saved items' },
        { to: '/saved-addresses', icon: 'bi-geo-alt', label: 'Saved Addresses', color: 'var(--sh-sky)', desc: 'Manage delivery addresses' },
        { to: '/shop', icon: 'bi-bag', label: 'Shop Now', color: 'var(--sh-indigo)', desc: 'Browse all products' },
    ];

    return (
        <>
            <PageHeader title="My Dashboard" icon="bi-grid" subtitle="Manage your account, orders, and preferences" />
            <div className="container py-4 py-md-5">
                {/* Welcome Card */}
                <div className="gradient-border-card mb-5 animate-in">
                    <div className="p-4 p-md-5">
                        <div className="d-flex flex-column flex-md-row align-items-center gap-4">
                            <div className="flex-shrink-0">
                                {user?.profilePic ? (
                                    <img src={user.profilePic} alt={user?.firstName} className="rounded-circle shadow" style={{ width: '90px', height: '90px', objectFit: 'cover', border: '3px solid var(--sh-indigo)' }} />
                                ) : (
                                    <span className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-700 shadow" style={{ width: '90px', height: '90px', background: 'var(--sh-gradient-primary)', fontSize: '2.2rem' }}>
                                        {(user?.firstName?.[0] || 'U').toUpperCase()}
                                    </span>
                                )}
                            </div>
                            <div className="text-center text-md-start">
                                <h2 className="fw-800 mb-1" style={{ color: 'var(--sh-slate-800)' }}>
                                    Welcome back, <span className="gradient-text">{user?.firstName}!</span>
                                </h2>
                                <p className="mb-0" style={{ color: 'var(--sh-slate-500)', fontSize: '0.95rem' }}>
                                    <i className="bi bi-envelope me-2" />{user?.email}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="row g-3 g-md-4 mb-5">
                    {[
                        { icon: 'bi-bag-check', label: 'Orders', value: '0', color: 'var(--sh-indigo)' },
                        { icon: 'bi-cart3', label: 'Cart Items', value: getCartCount().toString(), color: 'var(--sh-emerald)' },
                        { icon: 'bi-heart', label: 'Wishlist', value: '0', color: 'var(--sh-rose)' },
                        { icon: 'bi-geo-alt', label: 'Addresses', value: '0', color: 'var(--sh-sky)' },
                    ].map((stat, i) => (
                        <div className="col-6 col-md-3" key={stat.label}>
                            <div className="pro-card text-center h-100 animate-in" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="p-3 p-md-4">
                                    <div className="icon-circle mx-auto mb-3" style={{ background: `${stat.color}15`, color: stat.color }}>
                                        <i className={`bi ${stat.icon}`} />
                                    </div>
                                    <h3 className="fw-800 mb-1 gradient-text">{stat.value}</h3>
                                    <small className="fw-500" style={{ color: 'var(--sh-slate-500)' }}>{stat.label}</small>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Quick Links */}
                <h4 className="fw-700 mb-4 section-header" style={{ fontSize: '1.3rem' }}>Quick Links</h4>
                <div className="row g-3 g-md-4">
                    {quickLinks.map((item, i) => (
                        <div className="col-6 col-md-4" key={item.to}>
                            <Link to={item.to} className="text-decoration-none">
                                <div className="pro-card h-100 hover-lift animate-in" style={{ animationDelay: `${(i + 4) * 0.1}s` }}>
                                    <div className="p-3 p-md-4 text-center">
                                        <div className="icon-circle mx-auto mb-3" style={{ background: `${item.color}15`, color: item.color }}>
                                            <i className={`bi ${item.icon}`} />
                                        </div>
                                        <h6 className="fw-700 mb-1" style={{ color: 'var(--sh-slate-800)', fontSize: '0.92rem' }}>{item.label}</h6>
                                        <small style={{ color: 'var(--sh-slate-500)', fontSize: '0.8rem' }}>{item.desc}</small>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Dashboard;
