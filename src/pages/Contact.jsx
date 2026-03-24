import PageHeader from '../components/PageHeader';
import { rules, useFormValidation } from '../validation/formValidation';

const Contact = () => {
    const validationRules = {
        name: [rules.required('Name is required'), rules.minLength(2, 'Name must be at least 2 characters')],
        email: [rules.required('Email is required'), rules.email('Please enter a valid email')],
        phone: [rules.minLength(10, 'Phone number must be at least 10 digits')],
        subject: [rules.required('Subject is required'), rules.minLength(3, 'Subject must be at least 3 characters')],
        message: [rules.required('Message is required'), rules.minLength(10, 'Message must be at least 10 characters')]
    };

    const { values, errors, handleChange, handleBlur, handleSubmit, getInputClass } = useFormValidation({
        initialValues: { name: '', email: '', phone: '', subject: '', message: '' },
        validationRules,
        onSubmit: () => { }
    });

    const contactCards = [
        { icon: 'bi-geo-alt-fill', title: 'Visit Us', lines: ['123 Shopping Street', 'New York, NY 10001', 'United States'], color: 'var(--sh-indigo)' },
        { icon: 'bi-telephone-fill', title: 'Call Us', lines: ['Phone: +1 (555) 123-4567', 'Toll Free: 1-800-SHOPHUB', 'Mon-Fri: 9AM - 6PM EST'], color: 'var(--sh-violet)' },
        { icon: 'bi-envelope-fill', title: 'Email Us', lines: ['Support: support@shophub.com', 'Sales: sales@shophub.com', 'We reply within 24 hours'], color: 'var(--sh-sky)' }
    ];

    return (
        <div className="container py-5 py-lg-6">
            <PageHeader
                title="Contact Us"
                subtitle="Have questions or business inquiries? Our team is here to help you quickly."
                icon="bi-headset"
            />

            <div className="row g-4 mb-5">
                {contactCards.map((card, i) => (
                    <div className="col-lg-4 animate-in" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                        <div className="pro-card h-100 text-center">
                            <div className="p-5 d-flex flex-column align-items-center" style={{ gap: '1rem' }}>
                                <span
                                    className="icon-circle"
                                    style={{
                                        background: `linear-gradient(135deg, ${card.color}15, ${card.color}20)`,
                                        color: card.color,
                                        width: '64px', height: '64px'
                                    }}
                                >
                                    <i className={`bi ${card.icon}`} style={{ fontSize: '1.5rem' }} />
                                </span>
                                <h5 className="fw-700" style={{ color: 'var(--sh-slate-800)' }}>{card.title}</h5>
                                <p className="mb-0" style={{ fontSize: '0.9rem', lineHeight: '1.8', color: 'var(--sh-slate-500)' }}>
                                    {card.lines.map((line, j) => (<span key={j}>{line}<br /></span>))}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="row mt-5">
                <div className="col-lg-8 mx-auto">
                    <div className="gradient-border-card animate-in" style={{ animationDelay: '0.3s' }}>
                        <div className="p-5">
                            <h3 className="fw-800 gradient-text mb-5" style={{ fontSize: '1.5rem' }}>
                                Send us a Message
                            </h3>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label htmlFor="name" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Your Name *</label>
                                    <input type="text" className={`${getInputClass('name')} pro-input`} id="name" name="name" value={values.name} onChange={handleChange} onBlur={handleBlur} placeholder="Enter your name" />
                                    {errors.name && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.name}</div>)}
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="email" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Email Address *</label>
                                        <input type="email" className={`${getInputClass('email')} pro-input`} id="email" name="email" value={values.email} onChange={handleChange} onBlur={handleBlur} placeholder="your.email@example.com" />
                                        {errors.email && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.email}</div>)}
                                    </div>
                                    <div className="col-md-6 mb-4">
                                        <label htmlFor="phone" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Phone Number</label>
                                        <input type="tel" className={`${getInputClass('phone')} pro-input`} id="phone" name="phone" value={values.phone} onChange={handleChange} onBlur={handleBlur} placeholder="(123) 456-7890" />
                                        {errors.phone && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.phone}</div>)}
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="subject" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Subject *</label>
                                    <input type="text" className={`${getInputClass('subject')} pro-input`} id="subject" name="subject" value={values.subject} onChange={handleChange} onBlur={handleBlur} placeholder="What is this regarding?" />
                                    {errors.subject && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.subject}</div>)}
                                </div>

                                <div className="mb-4">
                                    <label htmlFor="message" className="form-label fw-600 mb-2" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-700)' }}>Message *</label>
                                    <textarea className={`${getInputClass('message')} pro-input`} id="message" rows="5" name="message" value={values.message} onChange={handleChange} onBlur={handleBlur} placeholder="Tell us more about your inquiry..." />
                                    {errors.message && (<div className="invalid-feedback d-block" style={{ fontSize: '0.82rem' }}>{errors.message}</div>)}
                                </div>

                                <div className="d-grid">
                                    <button className="btn btn-gradient btn-lg fw-600" type="submit" style={{ borderRadius: '50px' }}>
                                        <i className="bi bi-send me-2" />Send Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
