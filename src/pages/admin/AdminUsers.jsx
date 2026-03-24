import { useState, useEffect } from 'react';
import PageHeader from '../../components/PageHeader';

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch(`${API_URL}/api/auth/users`);
                const data = await res.json();
                if (data.success) {
                    setUsers(data.users);
                }
            } catch (err) {
                console.error('Error fetching users:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    return (
        <>
            <PageHeader title="Manage Users" icon="bi-people" subtitle="View and manage all registered users" />
            <div className="container py-4 py-md-5">
                <div className="gradient-border-card animate-in">
                    <div className="p-4 p-md-5">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="fw-700 mb-0">
                                <i className="bi bi-people me-2" style={{ color: 'var(--sh-indigo)' }} />
                                All Users
                                <span className="badge ms-2" style={{ background: 'var(--sh-gradient-primary)', fontSize: '0.75rem' }}>
                                    {users.length}
                                </span>
                            </h5>
                        </div>

                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border" style={{ color: 'var(--sh-indigo)' }} role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                                <p className="mt-3 fw-500" style={{ color: 'var(--sh-slate-500)' }}>Loading users...</p>
                            </div>
                        ) : users.length === 0 ? (
                            <div className="text-center py-5">
                                <i className="bi bi-people" style={{ fontSize: '3rem', color: 'var(--sh-slate-300)' }} />
                                <p className="mt-3 fw-500" style={{ color: 'var(--sh-slate-500)' }}>No users found</p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead>
                                        <tr style={{ background: 'var(--sh-slate-50)' }}>
                                            <th className="fw-700" style={{ color: 'var(--sh-slate-600)', fontSize: '0.82rem', letterSpacing: '0.5px' }}>#</th>
                                            <th className="fw-700" style={{ color: 'var(--sh-slate-600)', fontSize: '0.82rem', letterSpacing: '0.5px' }}>Name</th>
                                            <th className="fw-700" style={{ color: 'var(--sh-slate-600)', fontSize: '0.82rem', letterSpacing: '0.5px' }}>Email</th>
                                            <th className="fw-700" style={{ color: 'var(--sh-slate-600)', fontSize: '0.82rem', letterSpacing: '0.5px' }}>Phone</th>
                                            <th className="fw-700" style={{ color: 'var(--sh-slate-600)', fontSize: '0.82rem', letterSpacing: '0.5px' }}>Status</th>
                                            <th className="fw-700" style={{ color: 'var(--sh-slate-600)', fontSize: '0.82rem', letterSpacing: '0.5px' }}>Role</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((u, i) => (
                                            <tr key={u._id}>
                                                <td className="fw-600" style={{ color: 'var(--sh-slate-500)' }}>{i + 1}</td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-700"
                                                            style={{ width: '36px', height: '36px', background: 'var(--sh-gradient-primary)', fontSize: '0.85rem' }}>
                                                            {u.firstName?.[0]?.toUpperCase() || 'U'}
                                                        </span>
                                                        <span className="fw-600" style={{ color: 'var(--sh-slate-800)' }}>
                                                            {u.firstName} {u.lastName}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td style={{ color: 'var(--sh-slate-600)', fontSize: '0.9rem' }}>{u.email}</td>
                                                <td style={{ color: 'var(--sh-slate-600)', fontSize: '0.9rem' }}>{u.phone || '—'}</td>
                                                <td>
                                                    <span className="badge rounded-pill px-3 py-1"
                                                        style={{
                                                            background: u.status === 'Active' ? '#dcfce7' : '#fee2e2',
                                                            color: u.status === 'Active' ? '#16a34a' : '#dc2626',
                                                            fontSize: '0.78rem', fontWeight: 600
                                                        }}>
                                                        {u.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className="badge rounded-pill px-3 py-1"
                                                        style={{
                                                            background: u.role === 'admin' ? '#ede9fe' : '#e0f2fe',
                                                            color: u.role === 'admin' ? '#7c3aed' : '#0284c7',
                                                            fontSize: '0.78rem', fontWeight: 600
                                                        }}>
                                                        {u.role}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminUsers;
