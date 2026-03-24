import PageHeader from '../components/PageHeader';

const PrivacyPolicy = () => {
    const sections = [
        {
            title: 'Information We Collect',
            content: 'We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This includes your name, email address, shipping address, payment information, and any other information you choose to provide.'
        },
        {
            title: 'How We Use Your Information',
            content: 'We use the information we collect to process transactions, send order confirmations, respond to customer service requests, personalize your shopping experience, and send periodic emails regarding promotions or updates.'
        },
        {
            title: 'Information Sharing',
            content: 'We do not sell, trade, or otherwise transfer your personally identifiable information to third parties. This does not include trusted third parties who assist us in operating our website or servicing you, so long as those parties agree to keep this information confidential.'
        },
        {
            title: 'Data Security',
            content: 'We implement a variety of security measures to maintain the safety of your personal information. All sensitive/credit information is transmitted via Secure Socket Layer (SSL) technology and encrypted into our payment gateway provider\'s database.'
        },
        {
            title: 'Cookies',
            content: 'We use cookies to enhance your experience, gather general visitor information, and track visits to our website. You can choose to disable cookies through your browser settings, though this may affect some site functionality.'
        },
        {
            title: 'Your Consent',
            content: 'By using our site, you consent to this Privacy Policy. We may update this policy from time to time. Any changes will be posted on this page with an updated effective date.'
        }
    ];

    return (
        <div className="container py-5 py-lg-6">
            <PageHeader
                title="Privacy Policy"
                subtitle="How we collect, use, and protect your personal information."
                icon="bi-shield-lock"
            />

            <div className="row">
                <div className="col-lg-8 mx-auto">
                    <div className="gradient-border-card animate-in">
                        <div className="p-5">
                            <p className="mb-4" style={{ color: 'var(--sh-slate-500)', fontSize: '0.88rem' }}>
                                <strong style={{ color: 'var(--sh-slate-700)' }}>Last Updated:</strong> March 1, 2026
                            </p>
                            <p className="mb-5" style={{ color: 'var(--sh-slate-600)', lineHeight: '1.8', fontSize: '0.95rem' }}>
                                At ShopHub, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website and make purchases.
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

export default PrivacyPolicy;
