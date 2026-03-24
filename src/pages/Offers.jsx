import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const offers = [
    { id: 1, title: 'Up to 50% Off Electronics', description: 'Get amazing deals on headphones, smartwatches, speakers, and more.', badge: 'Limited Time', icon: 'bi-lightning-charge-fill', color: 'var(--sh-rose)' },
    { id: 2, title: 'Buy 2 Get 1 Free', description: 'Applicable on selected fashion and lifestyle products.', badge: 'Popular', icon: 'bi-tags-fill', color: 'var(--sh-violet)' },
    { id: 3, title: 'Free Shipping Weekend', description: 'No shipping charges on all orders above $49 this weekend only.', badge: 'Weekend Special', icon: 'bi-truck', color: 'var(--sh-sky)' },
    { id: 4, title: 'New User 10% Discount', description: 'Create an account and use code WELCOME10 on your first order.', badge: 'For New Users', icon: 'bi-person-check-fill', color: 'var(--sh-emerald)' },
];

const Offers = () => {
    return (
        <div className="container py-4 py-md-5">
            <PageHeader
                title="Latest Offers"
                subtitle="Save more with curated seasonal promotions and limited-time discounts."
                icon="bi-megaphone"
            />

            <div className="row g-4">
                {offers.map((offer, i) => (
                    <div className="col-12 col-md-6 animate-in" key={offer.id} style={{ animationDelay: `${i * 0.1}s` }}>
                        <div className="pro-card h-100">
                            <div className="p-4 p-md-5">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <span className="pro-badge" style={{ background: `linear-gradient(135deg, ${offer.color}15, ${offer.color}20)`, color: offer.color }}>
                                        {offer.badge}
                                    </span>
                                    <span className="icon-circle" style={{ width: '48px', height: '48px', background: `linear-gradient(135deg, ${offer.color}15, ${offer.color}20)`, color: offer.color }}>
                                        <i className={`bi ${offer.icon}`} style={{ fontSize: '1.2rem' }} />
                                    </span>
                                </div>
                                <h4 className="fw-700 mb-2" style={{ fontSize: '1.15rem', color: 'var(--sh-slate-800)' }}>{offer.title}</h4>
                                <p className="mb-4" style={{ color: 'var(--sh-slate-500)', fontSize: '0.9rem', lineHeight: '1.7' }}>{offer.description}</p>
                                <Link to="/shop" className="btn btn-gradient-outline" style={{ borderRadius: '50px', fontSize: '0.88rem' }}>
                                    Shop This Offer <i className="bi bi-arrow-right ms-1" />
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div
                className="rounded-4 p-5 mt-5 text-center animate-in position-relative overflow-hidden"
                style={{
                    background: 'var(--sh-gradient-primary)',
                    boxShadow: '0 10px 40px rgba(99, 102, 241, 0.3)'
                }}
            >
                <h2 className="fw-800 text-white mb-2" style={{ fontSize: '1.5rem' }}>Don't Miss Any Deal</h2>
                <p className="text-white mb-4" style={{ opacity: 0.85, fontSize: '0.95rem' }}>Create an account to receive exclusive offer alerts and coupon updates.</p>
                <Link to="/register" className="btn px-5" style={{ background: '#fff', color: 'var(--sh-indigo)', fontWeight: 700, borderRadius: '50px' }}>
                    Create Account <i className="bi bi-arrow-right ms-1" />
                </Link>
            </div>
        </div>
    );
};

export default Offers;
