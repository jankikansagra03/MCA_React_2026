import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import PageHeader from '../../components/PageHeader';

const AdminDashboard = () => {
    const { user } = useAuth();

    const stats = [
        { icon: 'bi-people', label: 'Total Users', value: '128', color: 'var(--sh-indigo)' },
        { icon: 'bi-box-seam', label: 'Products', value: '54', color: 'var(--sh-emerald)' },
        { icon: 'bi-bag-check', label: 'Orders', value: '89', color: 'var(--sh-amber)' },
        { icon: 'bi-currency-rupee', label: 'Revenue', value: '₹1.2L', color: 'var(--sh-rose)' },
    ];

    const quickActions = [
        { to: '/admin/users', icon: 'bi-people', label: 'Manage Users', color: 'var(--sh-violet)', desc: 'View & manage all users' },
        { to: '/admin/products', icon: 'bi-box-seam', label: 'Manage Products', color: 'var(--sh-emerald)', desc: 'Add, edit or remove products' },
    ];

    return (
        <>
            <PageHeader title="Admin Dashboard" icon="bi-speedometer2" subtitle="Manage your store, users, and orders" />
            <div className="container py-4 py-md-5">
                {/* Welcome */}
                <div className="gradient-border-card mb-5 animate-in">
                    <div className="p-4 p-md-5">
                        <div className="d-flex align-items-center gap-3">
                            <span className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-700 shadow"
                                style={{ width: '64px', height: '64px', background: 'linear-gradient(135deg, #ef4444, #f97316)', fontSize: '1.5rem' }}>
                                <i className="bi bi-shield-lock" />
                            </span>
                            <div>
                                <h2 className="fw-800 mb-1" style={{ color: 'var(--sh-slate-800)' }}>
                                    Hello, <span className="gradient-text">{user?.firstName || 'Admin'}!</span>
                                </h2>
                                <p className="mb-0" style={{ color: 'var(--sh-slate-500)', fontSize: '0.93rem' }}>
                                    <i className="bi bi-shield-check me-2" />Admin Panel
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats */}
                <div className="row g-3 g-md-4 mb-5">
                    {stats.map((stat, i) => (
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

                {/* Quick Actions */}
                <h4 className="fw-700 mb-4 section-header" style={{ fontSize: '1.3rem' }}>Quick Actions</h4>
                <div className="row g-3 g-md-4">
                    {quickActions.map((item, i) => (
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

export default AdminDashboard;
