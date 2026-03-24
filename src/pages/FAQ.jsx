import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const FAQ = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const faqs = [
        {
            category: 'Orders & Shipping',
            questions: [
                { q: 'How long does shipping take?', a: 'Standard shipping typically takes 5-7 business days. Express shipping is available and takes 2-3 business days. Free shipping is offered on orders over $100.' },
                { q: 'Can I track my order?', a: 'Yes! Once your order ships, you will receive a tracking number via email. You can use this to track your package in real-time.' },
                { q: 'Do you ship internationally?', a: 'Currently, we ship to the United States and Canada. We are working on expanding our shipping to more countries soon.' },
                { q: 'What if my order arrives damaged?', a: 'We take great care in packaging, but if your order arrives damaged, please contact us within 48 hours with photos and we will send a replacement immediately.' }
            ]
        },
        {
            category: 'Returns & Refunds',
            questions: [
                { q: 'What is your return policy?', a: 'We offer a 30-day return policy. Items must be unused, in original packaging, and with all tags attached. Return shipping is free for defective items.' },
                { q: 'How do I initiate a return?', a: 'Log into your account, go to Order History, select the order, and click "Return Item". Follow the instructions to print your return label.' },
                { q: 'When will I receive my refund?', a: 'Refunds are processed within 5-7 business days after we receive your return. The refund will be credited to your original payment method.' },
                { q: 'Can I exchange an item?', a: 'Yes! You can exchange items for a different size or color. Simply initiate a return and place a new order for the item you want.' }
            ]
        },
        {
            category: 'Payment & Security',
            questions: [
                { q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and Cash on Delivery in select areas.' },
                { q: 'Is my payment information secure?', a: 'Absolutely! We use industry-standard SSL encryption to protect your payment information. We never store your full credit card details.' },
                { q: 'Can I save my payment information?', a: 'Yes, you can securely save your payment methods in your account for faster checkout. All information is encrypted and secure.' },
                { q: 'Do you offer payment plans?', a: 'For orders over $200, we offer installment payment options through our partner services. This option is available at checkout.' }
            ]
        },
        {
            category: 'Account & Privacy',
            questions: [
                { q: 'Do I need an account to place an order?', a: 'No, you can checkout as a guest. However, creating an account allows you to track orders, save addresses, and earn rewards points.' },
                { q: 'How do I reset my password?', a: 'Click on "Forgot Password" on the login page. Enter your email address and we will send you a link to reset your password.' },
                { q: 'How is my personal information used?', a: 'We only use your information to process orders and improve your shopping experience. We never sell your data to third parties. See our Privacy Policy for details.' },
                { q: 'Can I delete my account?', a: 'Yes, you can delete your account at any time from your account settings. Please note that this action is permanent and cannot be undone.' }
            ]
        },
        {
            category: 'Products & Pricing',
            questions: [
                { q: 'Are your prices in USD?', a: 'Yes, all prices are displayed in US Dollars (USD) unless otherwise specified.' },
                { q: 'Do you offer price matching?', a: 'We strive to offer competitive prices. If you find a lower price on an identical item, contact us and we will do our best to match it.' },
                { q: 'How often do you restock items?', a: 'Restocking varies by product. You can sign up for email notifications on product pages to be alerted when out-of-stock items are available again.' },
                { q: 'Are product reviews verified?', a: 'Yes, all reviews are from verified purchasers. We do not allow fake reviews and moderate all submissions to ensure authenticity.' }
            ]
        }
    ];

    const filteredFaqs = faqs.map(category => ({
        ...category,
        questions: category.questions.filter(
            faq => faq.q.toLowerCase().includes(searchTerm.toLowerCase()) || faq.a.toLowerCase().includes(searchTerm.toLowerCase())
        )
    })).filter(category => category.questions.length > 0);

    return (
        <div className="container py-5 py-lg-6">
            <PageHeader
                title="Frequently Asked Questions"
                subtitle="Find quick answers about orders, shipping, payments, and account management."
                icon="bi-question-circle"
            />

            {/* Search */}
            <div className="mb-5 animate-in">
                <div
                    className="input-group input-group-lg mx-auto overflow-hidden"
                    style={{ maxWidth: '600px', borderRadius: '50px', border: '2px solid var(--sh-slate-200)', transition: 'all 0.3s ease' }}
                >
                    <span className="input-group-text bg-white border-0 ps-4" style={{ color: 'var(--sh-indigo)' }}>
                        <i className="bi bi-search" />
                    </span>
                    <input
                        type="text"
                        className="form-control border-0"
                        placeholder="Search for answers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ boxShadow: 'none', padding: '0.7rem 1rem' }}
                    />
                </div>
            </div>

            {/* FAQ Sections */}
            {filteredFaqs.length > 0 ? (
                filteredFaqs.map((category, catIndex) => (
                    <div key={catIndex} className="mb-5 animate-in" style={{ animationDelay: `${catIndex * 0.1}s` }}>
                        <h3 className="mb-4 fw-800 d-flex align-items-center gap-2" style={{ fontSize: '1.35rem' }}>
                            <span className="icon-circle" style={{ width: '36px', height: '36px', fontSize: '0.9rem' }}>
                                <i className="bi bi-question-circle-fill" />
                            </span>
                            <span style={{ color: 'var(--sh-slate-800)' }}>{category.category}</span>
                        </h3>
                        <div className="accordion" id={`accordion${catIndex}`}>
                            {category.questions.map((faq, qIndex) => (
                                <div className="pro-card mb-3" key={qIndex} style={{ border: '1px solid var(--sh-slate-200)' }}>
                                    <h2 className="accordion-header" id={`heading${catIndex}-${qIndex}`}>
                                        <button
                                            className={`accordion-button fw-600 ${qIndex !== 0 ? 'collapsed' : ''}`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#collapse${catIndex}-${qIndex}`}
                                            aria-expanded={qIndex === 0 ? 'true' : 'false'}
                                            aria-controls={`collapse${catIndex}-${qIndex}`}
                                            style={{ fontSize: '0.95rem', lineHeight: '1.4', padding: '1rem 1.5rem', borderRadius: 'var(--sh-radius-md)' }}
                                        >
                                            {faq.q}
                                        </button>
                                    </h2>
                                    <div
                                        id={`collapse${catIndex}-${qIndex}`}
                                        className={`accordion-collapse collapse ${qIndex === 0 ? 'show' : ''}`}
                                        aria-labelledby={`heading${catIndex}-${qIndex}`}
                                        data-bs-parent={`#accordion${catIndex}`}
                                    >
                                        <div className="accordion-body" style={{ fontSize: '0.93rem', lineHeight: '1.8', color: 'var(--sh-slate-500)' }}>
                                            {faq.a}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            ) : (
                <div className="text-center py-5 animate-in">
                    <span className="icon-circle-lg icon-circle mb-3" style={{ background: 'rgba(99,102,241,0.06)' }}>
                        <i className="bi bi-inbox" />
                    </span>
                    <p style={{ color: 'var(--sh-slate-500)', fontSize: '1.05rem' }} className="mt-4">No FAQs found matching your search.</p>
                </div>
            )}

            {/* Contact CTA */}
            <div
                className="rounded-4 p-5 text-center animate-in overflow-hidden position-relative"
                style={{
                    background: 'linear-gradient(135deg, #f0f0ff 0%, #f5f0ff 50%, #fff0f5 100%)',
                    border: '1px solid var(--sh-slate-200)'
                }}
            >
                <h4 className="fw-800 gradient-text mb-2" style={{ fontSize: '1.35rem' }}>Still have questions?</h4>
                <p style={{ color: 'var(--sh-slate-500)', fontSize: '0.95rem' }} className="mb-4">
                    Can't find the answer you're looking for? Our customer support team is here to help.
                </p>
                <Link to="/contact" className="btn btn-gradient btn-lg fw-600 px-5" style={{ borderRadius: '50px' }}>
                    <i className="bi bi-envelope me-2" />Contact Support
                </Link>
            </div>
        </div>
    );
};

export default FAQ;
