import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/useCart';

const SectionCard = ({ number, title, children }) => (
    <div className="gradient-border-card mb-4 animate-in" style={{ animationDelay: `${number * 0.1}s` }}>
        <div className="p-3 p-md-4">
            <div className="d-flex align-items-center gap-3 mb-4">
                <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-700"
                    style={{
                        width: '32px', height: '32px',
                        background: 'var(--sh-gradient-primary)',
                        fontSize: '0.85rem',
                        flexShrink: 0
                    }}
                >
                    {number}
                </span>
                <h5 className="mb-0 fw-700" style={{ color: 'var(--sh-slate-800)', fontSize: '1rem' }}>{title}</h5>
            </div>
            {children}
        </div>
    </div>
);

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [validated, setValidated] = useState(false);

    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        address: '', city: '', state: '', zip: '',
        paymentMethod: 'card'
    });

    if (cartItems.length === 0) {
        return (
            <div className="container py-5 text-center animate-in">
                <span className="icon-circle-lg icon-circle mb-4">
                    <i className="bi bi-bag-x" />
                </span>
                <h2 className="fw-700 gradient-text">Your cart is empty</h2>
                <Link to="/products" className="btn btn-gradient mt-3 px-5" style={{ borderRadius: '50px' }}>
                    Continue Shopping
                </Link>
            </div>
        );
    }

    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + tax + shipping;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
        } else {
            alert('Order placed successfully! (This is a demo - no actual payment processed)');
            clearCart();
            navigate('/');
        }
    };

    return (
        <div className="container py-4 py-md-5">
            <h1 className="fw-800 gradient-text mb-4 section-header animate-in" style={{ fontSize: '2rem' }}>Checkout</h1>

            <div className="row g-4">
                <div className="col-lg-8">
                    <form className={`needs-validation ${validated ? 'was-validated' : ''}`} noValidate onSubmit={handleSubmit}>
                        <SectionCard number={1} title="Contact Information">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="firstName" className="form-label fw-500" style={{ fontSize: '0.88rem' }}>First Name *</label>
                                    <input required type="text" className="form-control pro-input" id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" />
                                    <div className="invalid-feedback">Please provide your first name.</div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="lastName" className="form-label fw-500" style={{ fontSize: '0.88rem' }}>Last Name *</label>
                                    <input required type="text" className="form-control pro-input" id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" />
                                    <div className="invalid-feedback">Please provide your last name.</div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="email" className="form-label fw-500" style={{ fontSize: '0.88rem' }}>Email *</label>
                                    <input required type="email" className="form-control pro-input" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="john.doe@example.com" />
                                    <div className="invalid-feedback">Please provide a valid email.</div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="phone" className="form-label fw-500" style={{ fontSize: '0.88rem' }}>Phone *</label>
                                    <input required type="tel" className="form-control pro-input" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="(123) 456-7890" />
                                    <div className="invalid-feedback">Please provide your phone number.</div>
                                </div>
                            </div>
                        </SectionCard>

                        <SectionCard number={2} title="Shipping Address">
                            <div className="row">
                                <div className="col-12 mb-3">
                                    <label htmlFor="address" className="form-label fw-500" style={{ fontSize: '0.88rem' }}>Street Address *</label>
                                    <input required type="text" className="form-control pro-input" id="address" name="address" value={formData.address} onChange={handleChange} placeholder="123 Main St" />
                                    <div className="invalid-feedback">Please provide your address.</div>
                                </div>
                                <div className="col-md-6 mb-3">
                                    <label htmlFor="city" className="form-label fw-500" style={{ fontSize: '0.88rem' }}>City *</label>
                                    <input required type="text" className="form-control pro-input" id="city" name="city" value={formData.city} onChange={handleChange} placeholder="New York" />
                                    <div className="invalid-feedback">Please provide your city.</div>
                                </div>
                                <div className="col-md-3 mb-3">
                                    <label htmlFor="state" className="form-label fw-500" style={{ fontSize: '0.88rem' }}>State *</label>
                                    <input required type="text" className="form-control pro-input" id="state" name="state" value={formData.state} onChange={handleChange} placeholder="NY" />
                                    <div className="invalid-feedback">Please provide your state.</div>
                                </div>
                                <div className="col-md-3 mb-3">
                                    <label htmlFor="zip" className="form-label fw-500" style={{ fontSize: '0.88rem' }}>ZIP Code *</label>
                                    <input required type="text" className="form-control pro-input" id="zip" name="zip" value={formData.zip} onChange={handleChange} placeholder="10001" />
                                    <div className="invalid-feedback">Please provide your ZIP code.</div>
                                </div>
                            </div>
                        </SectionCard>

                        <SectionCard number={3} title="Payment Method">
                            <div className="d-flex flex-column gap-3">
                                {[
                                    { value: 'card', label: 'Credit/Debit Card', icon: 'bi-credit-card' },
                                    { value: 'paypal', label: 'PayPal', icon: 'bi-paypal' },
                                    { value: 'cod', label: 'Cash on Delivery', icon: 'bi-cash-stack' }
                                ].map((method) => (
                                    <label
                                        key={method.value}
                                        className="d-flex align-items-center gap-3 p-3 rounded-3"
                                        style={{
                                            border: `2px solid ${formData.paymentMethod === method.value ? 'var(--sh-indigo)' : 'var(--sh-slate-200)'}`,
                                            background: formData.paymentMethod === method.value ? 'rgba(99,102,241,0.04)' : 'transparent',
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="paymentMethod"
                                            value={method.value}
                                            checked={formData.paymentMethod === method.value}
                                            onChange={handleChange}
                                            style={{ accentColor: 'var(--sh-indigo)' }}
                                        />
                                        <i className={`bi ${method.icon}`} style={{ color: 'var(--sh-indigo)', fontSize: '1.1rem' }} />
                                        <span className="fw-500" style={{ color: 'var(--sh-slate-700)' }}>{method.label}</span>
                                    </label>
                                ))}
                            </div>
                        </SectionCard>

                        <div className="d-flex justify-content-between flex-wrap gap-3">
                            <Link to="/cart" className="btn btn-gradient-outline" style={{ borderRadius: '50px' }}>
                                <i className="bi bi-arrow-left me-2" />Back to Cart
                            </Link>
                            <button type="submit" className="btn btn-gradient btn-lg px-5" style={{ borderRadius: '50px' }}>
                                <i className="bi bi-lock me-2" />Place Order
                            </button>
                        </div>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="col-lg-4 animate-in" style={{ animationDelay: '0.2s' }}>
                    <div className="gradient-border-card sticky-top" style={{ top: '20px' }}>
                        <div className="p-4" style={{ background: 'var(--sh-gradient-primary)', color: '#fff', borderRadius: 'var(--sh-radius-md) var(--sh-radius-md) 0 0' }}>
                            <h5 className="mb-0 fw-700"><i className="bi bi-receipt me-2" />Order Summary</h5>
                        </div>
                        <div className="p-4">
                            <div className="mb-3">
                                <h6 className="fw-600 mb-3" style={{ color: 'var(--sh-slate-700)', fontSize: '0.9rem' }}>
                                    Items ({cartItems.length})
                                </h6>
                                {cartItems.map(item => (
                                    <div key={item.id} className="d-flex justify-content-between mb-2" style={{ fontSize: '0.85rem' }}>
                                        <span style={{ color: 'var(--sh-slate-600)' }}>{item.name} × {item.quantity}</span>
                                        <span className="fw-600">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="pro-divider" />
                            <div className="d-flex justify-content-between mb-2">
                                <span style={{ color: 'var(--sh-slate-600)' }}>Subtotal:</span>
                                <strong>${subtotal.toFixed(2)}</strong>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span style={{ color: 'var(--sh-slate-600)' }}>Tax (10%):</span>
                                <strong>${tax.toFixed(2)}</strong>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span style={{ color: 'var(--sh-slate-600)' }}>Shipping:</span>
                                <strong>
                                    {shipping === 0 ? (
                                        <span style={{ color: 'var(--sh-emerald)' }}>FREE</span>
                                    ) : (
                                        `$${shipping.toFixed(2)}`
                                    )}
                                </strong>
                            </div>
                            <div className="pro-divider" />
                            <div className="d-flex justify-content-between">
                                <h5 className="fw-700">Total:</h5>
                                <h5 className="fw-800 gradient-text">${total.toFixed(2)}</h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
