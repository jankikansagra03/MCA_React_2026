import { useAuth } from '../context/useAuth';
import PageHeader from '../components/PageHeader';

const Profile = () => {
    const { user } = useAuth();

    const infoItems = [
        { icon: 'bi-person', label: 'First Name', value: user?.firstName, color: 'var(--sh-indigo)' },
        { icon: 'bi-person', label: 'Last Name', value: user?.lastName, color: 'var(--sh-violet)' },
        { icon: 'bi-envelope', label: 'Email', value: user?.email, color: 'var(--sh-sky)' },
        { icon: 'bi-phone', label: 'Phone', value: user?.phone || 'Not provided', color: 'var(--sh-emerald)' },
        { icon: 'bi-gender-ambiguous', label: 'Gender', value: user?.gender ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1) : 'Not specified', color: 'var(--sh-amber)' },
        { icon: 'bi-shield-check', label: 'Role', value: user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'User', color: 'var(--sh-rose)' },
    ];

    return (
        <>
            <PageHeader title="My Profile" icon="bi-person" subtitle="View and manage your personal information" />
            <div className="container py-4 py-md-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Profile Header Card */}
                        <div className="gradient-border-card mb-4 animate-in">
                            <div className="p-4 p-md-5 text-center">
                                {user?.profilePic ? (
                                    <img src={user.profilePic} alt={user?.firstName} className="rounded-circle shadow mb-3" style={{ width: '100px', height: '100px', objectFit: 'cover', border: '4px solid var(--sh-indigo)' }} />
                                ) : (
                                    <span className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-700 shadow mb-3" style={{ width: '100px', height: '100px', background: 'var(--sh-gradient-primary)', fontSize: '2.5rem' }}>
                                        {(user?.firstName?.[0] || 'U').toUpperCase()}
                                    </span>
                                )}
                                <h3 className="fw-800 gradient-text mb-1">{user?.firstName} {user?.lastName}</h3>
                                <p className="mb-0" style={{ color: 'var(--sh-slate-500)', fontSize: '0.9rem' }}>{user?.email}</p>
                            </div>
                        </div>

                        {/* Info Cards */}
                        <div className="row g-3">
                            {infoItems.map((item, i) => (
                                <div className="col-md-6" key={item.label}>
                                    <div className="pro-card h-100 animate-in" style={{ animationDelay: `${i * 0.08}s` }}>
                                        <div className="p-3 d-flex align-items-center gap-3">
                                            <div className="icon-circle flex-shrink-0" style={{ width: '44px', height: '44px', fontSize: '1rem', background: `${item.color}12`, color: item.color }}>
                                                <i className={`bi ${item.icon}`} />
                                            </div>
                                            <div>
                                                <small className="fw-500 d-block" style={{ color: 'var(--sh-slate-500)', fontSize: '0.78rem' }}>{item.label}</small>
                                                <span className="fw-600" style={{ color: 'var(--sh-slate-800)', fontSize: '0.92rem' }}>{item.value}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Profile;
