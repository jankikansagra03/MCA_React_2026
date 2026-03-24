import { useState } from 'react';
import PageHeader from '../components/PageHeader';

const SavedAddresses = () => {
    const [addresses, setAddresses] = useState([
        { id: 1, label: 'Home', name: 'Janki Kansagra', line1: '123 Main Street', line2: 'Apt 4B', city: 'Ahmedabad', state: 'Gujarat', pincode: '380015', phone: '9876543210', isDefault: true },
        { id: 2, label: 'Office', name: 'Janki Kansagra', line1: '456 Business Park', line2: 'Floor 3', city: 'Gandhinagar', state: 'Gujarat', pincode: '382007', phone: '9876543210', isDefault: false },
    ]);
    const [showForm, setShowForm] = useState(false);
    const [newAddress, setNewAddress] = useState({ label: '', name: '', line1: '', line2: '', city: '', state: '', pincode: '', phone: '' });

    const handleDelete = (id) => setAddresses(prev => prev.filter(a => a.id !== id));
    const setDefault = (id) => setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));

    const handleAdd = (e) => {
        e.preventDefault();
        if (!newAddress.name || !newAddress.line1 || !newAddress.city || !newAddress.pincode) return;
        setAddresses(prev => [...prev, { ...newAddress, id: Date.now(), isDefault: prev.length === 0 }]);
        setNewAddress({ label: '', name: '', line1: '', line2: '', city: '', state: '', pincode: '', phone: '' });
        setShowForm(false);
    };

    const labelColors = { Home: 'var(--sh-indigo)', Office: 'var(--sh-emerald)', Other: 'var(--sh-amber)' };

    return (
        <>
            <PageHeader title="Saved Addresses" icon="bi-geo-alt" subtitle="Manage your delivery addresses" />
            <div className="container py-4 py-md-5">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        {/* Address List */}
                        {addresses.length === 0 && !showForm && (
                            <div className="text-center py-5 animate-in">
                                <div className="icon-circle mx-auto mb-4" style={{ width: '80px', height: '80px', fontSize: '2rem', background: 'rgba(14,165,233,0.08)', color: 'var(--sh-sky)' }}>
                                    <i className="bi bi-geo-alt" />
                                </div>
                                <h4 className="fw-700 mb-3" style={{ color: 'var(--sh-slate-800)' }}>No addresses saved</h4>
                                <p style={{ color: 'var(--sh-slate-500)' }}>Add your first delivery address</p>
                            </div>
                        )}

                        {addresses.map((addr, i) => (
                            <div className="pro-card mb-3 animate-in" key={addr.id} style={{ animationDelay: `${i * 0.08}s` }}>
                                <div className="p-3 p-md-4">
                                    <div className="d-flex justify-content-between align-items-start mb-2 flex-wrap gap-2">
                                        <div className="d-flex align-items-center gap-2">
                                            <span className="badge rounded-pill px-3 py-1 fw-600" style={{ background: `${labelColors[addr.label] || 'var(--sh-slate-500)'}15`, color: labelColors[addr.label] || 'var(--sh-slate-600)', fontSize: '0.78rem' }}>
                                                <i className={`bi ${addr.label === 'Home' ? 'bi-house' : addr.label === 'Office' ? 'bi-building' : 'bi-pin-map'} me-1`} />
                                                {addr.label || 'Address'}
                                            </span>
                                            {addr.isDefault && (
                                                <span className="badge rounded-pill px-2 py-1" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--sh-emerald)', fontSize: '0.72rem' }}>
                                                    <i className="bi bi-check-circle me-1" />Default
                                                </span>
                                            )}
                                        </div>
                                        <div className="d-flex gap-2">
                                            {!addr.isDefault && (
                                                <button onClick={() => setDefault(addr.id)} className="btn btn-sm px-2 py-1" style={{ fontSize: '0.78rem', color: 'var(--sh-indigo)', background: 'rgba(99,102,241,0.06)', border: 'none', borderRadius: '6px' }}>
                                                    Set Default
                                                </button>
                                            )}
                                            <button onClick={() => handleDelete(addr.id)} className="btn btn-sm px-2 py-1" style={{ fontSize: '0.78rem', color: 'var(--sh-rose)', background: 'rgba(244,63,94,0.06)', border: 'none', borderRadius: '6px' }}>
                                                <i className="bi bi-trash" />
                                            </button>
                                        </div>
                                    </div>
                                    <p className="fw-600 mb-1" style={{ fontSize: '0.92rem', color: 'var(--sh-slate-800)' }}>{addr.name}</p>
                                    <p className="mb-1" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-600)' }}>
                                        {addr.line1}{addr.line2 && `, ${addr.line2}`}
                                    </p>
                                    <p className="mb-1" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-600)' }}>
                                        {addr.city}, {addr.state} — {addr.pincode}
                                    </p>
                                    {addr.phone && (
                                        <p className="mb-0" style={{ fontSize: '0.82rem', color: 'var(--sh-slate-500)' }}>
                                            <i className="bi bi-phone me-1" />{addr.phone}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Add Address Form */}
                        {showForm && (
                            <div className="pro-card mb-3 animate-in">
                                <div className="p-4">
                                    <h6 className="fw-700 mb-3" style={{ color: 'var(--sh-slate-800)' }}>
                                        <i className="bi bi-plus-circle me-2" style={{ color: 'var(--sh-indigo)' }} />Add New Address
                                    </h6>
                                    <form onSubmit={handleAdd}>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label fw-600" style={{ fontSize: '0.84rem', color: 'var(--sh-slate-600)' }}>Label</label>
                                                <select className="form-select pro-input" value={newAddress.label} onChange={e => setNewAddress({ ...newAddress, label: e.target.value })}>
                                                    <option value="">Select</option>
                                                    <option value="Home">Home</option>
                                                    <option value="Office">Office</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-600" style={{ fontSize: '0.84rem', color: 'var(--sh-slate-600)' }}>Full Name *</label>
                                                <input type="text" className="form-control pro-input" value={newAddress.name} onChange={e => setNewAddress({ ...newAddress, name: e.target.value })} required />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-600" style={{ fontSize: '0.84rem', color: 'var(--sh-slate-600)' }}>Address Line 1 *</label>
                                                <input type="text" className="form-control pro-input" value={newAddress.line1} onChange={e => setNewAddress({ ...newAddress, line1: e.target.value })} required />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label fw-600" style={{ fontSize: '0.84rem', color: 'var(--sh-slate-600)' }}>Address Line 2</label>
                                                <input type="text" className="form-control pro-input" value={newAddress.line2} onChange={e => setNewAddress({ ...newAddress, line2: e.target.value })} />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label fw-600" style={{ fontSize: '0.84rem', color: 'var(--sh-slate-600)' }}>City *</label>
                                                <input type="text" className="form-control pro-input" value={newAddress.city} onChange={e => setNewAddress({ ...newAddress, city: e.target.value })} required />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label fw-600" style={{ fontSize: '0.84rem', color: 'var(--sh-slate-600)' }}>State</label>
                                                <input type="text" className="form-control pro-input" value={newAddress.state} onChange={e => setNewAddress({ ...newAddress, state: e.target.value })} />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label fw-600" style={{ fontSize: '0.84rem', color: 'var(--sh-slate-600)' }}>Pincode *</label>
                                                <input type="text" className="form-control pro-input" value={newAddress.pincode} onChange={e => setNewAddress({ ...newAddress, pincode: e.target.value })} required />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-600" style={{ fontSize: '0.84rem', color: 'var(--sh-slate-600)' }}>Phone</label>
                                                <input type="tel" className="form-control pro-input" value={newAddress.phone} onChange={e => setNewAddress({ ...newAddress, phone: e.target.value })} />
                                            </div>
                                        </div>
                                        <div className="d-flex gap-2 mt-4">
                                            <button type="submit" className="btn btn-gradient fw-600 px-4" style={{ borderRadius: '50px', fontSize: '0.88rem' }}>Save Address</button>
                                            <button type="button" onClick={() => setShowForm(false)} className="btn px-4 fw-600" style={{ borderRadius: '50px', fontSize: '0.88rem', color: 'var(--sh-slate-600)', background: 'var(--sh-slate-100)' }}>Cancel</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {/* Add Button */}
                        {!showForm && (
                            <button onClick={() => setShowForm(true)} className="btn btn-gradient-outline w-100 fw-600 py-3 animate-in" style={{ borderRadius: 'var(--sh-radius-md)', fontSize: '0.92rem', borderStyle: 'dashed' }}>
                                <i className="bi bi-plus-lg me-2" />Add New Address
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default SavedAddresses;
