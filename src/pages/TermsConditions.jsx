import PageHeader from '../components/PageHeader';

const TermsConditions = () => {
    const sections = [
        {
            title: 'Acceptance of Terms',
            content: 'By accessing or using ShopHub, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not use our services.'
        },
        {
            title: 'Orders & Payments',
            content: 'All orders placed through our website are subject to acceptance and availability. We reserve the right to refuse or cancel any order at any time. Prices are subject to change without notice. Payment must be received before the order is processed.'
        },
        {
            title: 'Shipping & Delivery',
            content: 'We aim to deliver products within the estimated timeframe, but delivery dates are not guaranteed. ShopHub is not responsible for delays caused by carriers, customs processing, or unforeseen circumstances.'
        },
        {
            title: 'Returns & Exchanges',
            content: 'Items may be returned within 30 days of receipt in their original condition and packaging. Certain products may be exempt from returns. Refunds will be processed within 5-7 business days after receiving the returned item.'
        },
        {
            title: 'User Accounts',
            content: 'You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account.'
        },
        {
            title: 'Limitation of Liability',
            content: 'ShopHub shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your access to or use of our services, even if we have been advised of the possibility of such damages.'
        }
    ];

    return (
        <div className="container py-5 py-lg-6">
            <PageHeader
                title="Terms & Conditions"
                subtitle="Please read these terms carefully before using our services."
                icon="bi-file-earmark-text"
            />

            <div className="row">
                <div className="col-lg-8 mx-auto">
                    <div className="gradient-border-card animate-in">
                        <div className="p-5">
                            <p className="mb-4" style={{ color: 'var(--sh-slate-500)', fontSize: '0.88rem' }}>
                                <strong style={{ color: 'var(--sh-slate-700)' }}>Effective Date:</strong> March 1, 2026
                            </p>
                            <p className="mb-5" style={{ color: 'var(--sh-slate-600)', lineHeight: '1.8', fontSize: '0.95rem' }}>
                                Welcome to ShopHub. These Terms and Conditions govern your use of our website, your purchases, and any interactions with our platform and services.
                            </p>

                            {sections.map((section, i) => (
                                <div key={i} className="mb-4 pb-3" style={{ borderBottom: i < sections.length - 1 ? '1px solid var(--sh-slate-100)' : 'none' }}>
                                    <h4 className="fw-700 mb-3 d-flex align-items-center gap-3" style={{ fontSize: '1.1rem' }}>
                                        <span
                                            className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-700"
                                            style={{
                                                width: '28px', height: '28px',
                                                background: 'var(--sh-gradient-primary)',
                                                fontSize: '0.75rem',
                                                flexShrink: 0
                                            }}
                                        >
                                            {i + 1}
                                        </span>
                                        <span style={{ color: 'var(--sh-slate-800)' }}>{section.title}</span>
                                    </h4>
                                    <p className="mb-0" style={{ color: 'var(--sh-slate-500)', lineHeight: '1.8', fontSize: '0.93rem', paddingLeft: '44px' }}>
                                        {section.content}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsConditions;
