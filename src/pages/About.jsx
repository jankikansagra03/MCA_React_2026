import PageHeader from '../components/PageHeader';

const About = () => {
    return (
        <div className="container py-5 py-lg-6">
            <PageHeader
                title="About ShopHub"
                subtitle="Your trusted online shopping destination focused on quality and customer success."
                icon="bi-building"
            />

            {/* Story Section */}
            <div className="row mb-5">
                <div className="col-lg-10 mx-auto">
                    <div className="gradient-border-card animate-in">
                        <div className="p-5">
                            <h2 className="fw-800 gradient-text mb-4" style={{ fontSize: '1.75rem' }}>Our Story</h2>
                            <p className="lead mb-4" style={{ lineHeight: '1.8', fontSize: '1.05rem', color: 'var(--sh-slate-600)' }}>
                                ShopHub was founded with a simple mission: to make quality products accessible to everyone, everywhere.
                            </p>
                            <p style={{ lineHeight: '1.8', fontSize: '0.95rem', color: 'var(--sh-slate-500)' }} className="mb-3">
                                What started as a small online store has grown into a thriving marketplace serving thousands of customers worldwide. We believe in providing not just products, but experiences that delight our customers at every touchpoint.
                            </p>
                            <p style={{ lineHeight: '1.8', fontSize: '0.95rem', color: 'var(--sh-slate-500)' }}>
                                Our team is passionate about curating the best products, ensuring quality, and delivering exceptional customer service. Every item in our catalog is carefully selected to meet our high standards.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="mb-5">
                <div className="text-center mb-5">
                    <h2 className="fw-800 gradient-text section-header section-header-center" style={{ fontSize: '2rem' }}>Our Values</h2>
                </div>
                <div className="row g-4">
                    {[
                        { icon: 'bi-star-fill', title: 'Quality First', desc: 'We never compromise on quality. Every product is vetted to ensure it meets our rigorous standards.', color: 'var(--sh-amber)' },
                        { icon: 'bi-people-fill', title: 'Customer Focused', desc: 'Our customers are at the heart of everything we do. Your satisfaction is our top priority.', color: 'var(--sh-indigo)' },
                        { icon: 'bi-shield-check', title: 'Trust & Security', desc: 'We protect your data and ensure secure transactions with industry-leading security measures.', color: 'var(--sh-emerald)' }
                    ].map((value, i) => (
                        <div className="col-md-4 animate-in" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="pro-card h-100 text-center">
                                <div className="p-5 d-flex flex-column align-items-center" style={{ gap: '1rem' }}>
                                    <span className="icon-circle" style={{ background: `linear-gradient(135deg, ${value.color}15, ${value.color}20)`, color: value.color }}>
                                        <i className={`bi ${value.icon}`} style={{ fontSize: '1.4rem' }} />
                                    </span>
                                    <h4 className="fw-700" style={{ fontSize: '1.1rem', color: 'var(--sh-slate-800)' }}>{value.title}</h4>
                                    <p className="mb-0" style={{ fontSize: '0.9rem', lineHeight: '1.7', color: 'var(--sh-slate-500)' }}>{value.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Stats Section */}
            <div
                className="rounded-4 p-5 mb-5 text-white animate-in"
                style={{
                    background: 'var(--sh-gradient-primary)',
                    boxShadow: '0 10px 40px rgba(99, 102, 241, 0.3)'
                }}
            >
                <div className="row text-center">
                    {[
                        { stat: '50K+', label: 'Happy Customers' },
                        { stat: '10K+', label: 'Products' },
                        { stat: '100+', label: 'Brands' },
                        { stat: '4.8★', label: 'Average Rating' }
                    ].map((item, i) => (
                        <div className="col-md-3 mb-4 mb-md-0" key={i}>
                            <h2 className="fw-900 mb-2" style={{ fontSize: '2.5rem' }}>{item.stat}</h2>
                            <p className="mb-0" style={{ fontSize: '0.95rem', opacity: 0.85 }}>{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Team Section */}
            <div className="mb-5">
                <div className="text-center mb-5">
                    <h2 className="fw-800 gradient-text section-header section-header-center" style={{ fontSize: '2rem' }}>Meet Our Team</h2>
                </div>
                <div className="row g-4">
                    {[
                        { name: 'Sarah Johnson', role: 'CEO & Founder' },
                        { name: 'Michael Chen', role: 'Head of Operations' },
                        { name: 'Emily Rodriguez', role: 'Customer Success Lead' }
                    ].map((member, i) => (
                        <div className="col-md-4 animate-in" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="pro-card overflow-hidden">
                                <div
                                    className="position-relative"
                                    style={{
                                        height: '250px',
                                        background: 'var(--sh-gradient-primary)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <i className="bi bi-person-circle text-white" style={{ fontSize: '100px', opacity: 0.6 }} />
                                </div>
                                <div className="text-center p-4">
                                    <h5 className="fw-700 mb-1" style={{ color: 'var(--sh-slate-800)' }}>{member.name}</h5>
                                    <p className="mb-3" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-500)' }}>{member.role}</p>
                                    <div className="d-flex justify-content-center gap-3">
                                        <a href="#" style={{ color: 'var(--sh-indigo)', transition: 'transform 0.3s' }}><i className="bi bi-linkedin fs-5" /></a>
                                        <a href="#" style={{ color: 'var(--sh-indigo)', transition: 'transform 0.3s' }}><i className="bi bi-twitter fs-5" /></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
