import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

    if (cartItems.length === 0) {
        return (
            <div
                className="text-center animate-in"
                style={{
                    minHeight: '60vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, #f0f0ff 0%, #f5f0ff 50%, #fff0f5 100%)'
                }}
            >
                <span className="icon-circle-lg icon-circle mb-4 animate-float" style={{ width: '100px', height: '100px' }}>
                    <i className="bi bi-cart-x" style={{ fontSize: '2.5rem' }} />
                </span>
                <h2 className="fw-800 gradient-text mb-2">Your cart is empty</h2>
                <p style={{ color: 'var(--sh-slate-500)', maxWidth: '400px' }}>Add some products to get started!</p>
                <Link to="/products" className="btn btn-gradient mt-3 px-5" style={{ borderRadius: '50px' }}>
                    <i className="bi bi-bag me-2" />Continue Shopping
                </Link>
            </div>
        );
    }

    const subtotal = getCartTotal();
    const tax = subtotal * 0.1;
    const shipping = subtotal > 100 ? 0 : 10;
    const total = subtotal + tax + shipping;
    const freeShippingProgress = Math.min((subtotal / 100) * 100, 100);

    return (
        <div className="container py-4 py-md-5">
            <h1 className="fw-800 gradient-text mb-4 section-header animate-in" style={{ fontSize: '2rem' }}>
                Shopping Cart
            </h1>

            <div className="row g-4">
                {/* Cart Items */}
                <div className="col-lg-8 animate-in" style={{ animationDelay: '0.1s' }}>
                    <div className="gradient-border-card">
                        {/* Header */}
                        <div className="p-3 px-4" style={{ background: 'var(--sh-slate-50)', borderBottom: '1px solid var(--sh-slate-200)' }}>
                            <div className="row align-items-center">
                                <div className="col"><span className="fw-600" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-600)' }}>Product</span></div>
                                <div className="col-2 text-center d-none d-md-block"><span className="fw-600" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-600)' }}>Price</span></div>
                                <div className="col-2 text-center d-none d-md-block"><span className="fw-600" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-600)' }}>Qty</span></div>
                                <div className="col-2 text-end d-none d-md-block"><span className="fw-600" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-600)' }}>Total</span></div>
                                <div className="col-1"></div>
                            </div>
                        </div>

                        {/* Items */}
                        {cartItems.map((item, i) => (
                            <div
                                key={item.id}
                                className="p-3 px-4 animate-in"
                                style={{
                                    borderBottom: i < cartItems.length - 1 ? '1px solid var(--sh-slate-100)' : 'none',
                                    animationDelay: `${(i + 1) * 0.08}s`,
                                    transition: 'background 0.3s ease'
                                }}
                            >
                                <div className="row align-items-center">
                                    <div className="col-3 col-md-2">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="img-fluid"
                                            style={{ borderRadius: 'var(--sh-radius-sm)', objectFit: 'cover', aspectRatio: '1' }}
                                        />
                                    </div>
                                    <div className="col-9 col-md-4">
                                        <Link to={`/product/${item.id}`} className="text-decoration-none">
                                            <strong className="fw-600" style={{ color: 'var(--sh-slate-800)', fontSize: '0.9rem' }}>{item.name}</strong>
                                        </Link>
                                        <div className="d-md-none mt-1" style={{ color: 'var(--sh-slate-500)', fontSize: '0.85rem' }}>
                                            ${item.price.toFixed(2)}
                                        </div>
                                    </div>
                                    <div className="col-4 col-md-2 text-center d-none d-md-block">
                                        <span className="fw-500" style={{ color: 'var(--sh-slate-600)' }}>${item.price.toFixed(2)}</span>
                                    </div>
                                    <div className="col-4 col-md-2 text-center">
                                        <div className="d-flex justify-content-center align-items-center gap-2">
                                            <button
                                                className="btn btn-sm"
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                style={{
                                                    width: '30px', height: '30px', padding: 0,
                                                    border: '2px solid var(--sh-slate-200)',
                                                    borderRadius: '50%',
                                                    color: 'var(--sh-slate-600)',
                                                    fontSize: '0.85rem',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                }}
                                            >
                                                <i className="bi bi-dash" />
                                            </button>
                                            <span className="fw-700" style={{ minWidth: '24px', textAlign: 'center', color: 'var(--sh-slate-800)' }}>
                                                {item.quantity}
                                            </span>
                                            <button
                                                className="btn btn-sm"
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                style={{
                                                    width: '30px', height: '30px', padding: 0,
                                                    border: '2px solid var(--sh-slate-200)',
                                                    borderRadius: '50%',
                                                    color: 'var(--sh-slate-600)',
                                                    fontSize: '0.85rem',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                }}
                                            >
                                                <i className="bi bi-plus" />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-4 col-md-2 text-end">
                                        <strong className="fw-700 gradient-text">${(item.price * item.quantity).toFixed(2)}</strong>
                                    </div>
                                    <div className="col-4 col-md-1 text-end">
                                        <button
                                            className="btn btn-link p-0"
                                            onClick={() => removeFromCart(item.id)}
                                            style={{ color: 'var(--sh-rose)', transition: 'transform 0.3s' }}
                                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.2)'}
                                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        >
                                            <i className="bi bi-trash" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Footer Actions */}
                        <div className="p-3 px-4" style={{ background: 'var(--sh-slate-50)', borderTop: '1px solid var(--sh-slate-200)' }}>
                            <div className="d-flex justify-content-between flex-wrap gap-2">
                                <Link to="/products" className="btn btn-gradient-outline" style={{ borderRadius: '50px', fontSize: '0.88rem' }}>
                                    <i className="bi bi-arrow-left me-2" />Continue Shopping
                                </Link>
                                <button
                                    className="btn"
                                    onClick={clearCart}
                                    style={{ color: 'var(--sh-rose)', fontWeight: 600, fontSize: '0.88rem' }}
                                >
                                    <i className="bi bi-trash me-1" />Clear Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="col-lg-4 animate-in" style={{ animationDelay: '0.2s' }}>
                    <div className="gradient-border-card sticky-top" style={{ top: '20px' }}>
                        <div className="p-4" style={{ background: 'var(--sh-gradient-primary)', color: '#fff', borderRadius: 'var(--sh-radius-md) var(--sh-radius-md) 0 0' }}>
                            <h5 className="mb-0 fw-700"><i className="bi bi-receipt me-2" />Order Summary</h5>
                        </div>
                        <div className="p-4">
                            <div className="d-flex justify-content-between mb-3">
                                <span style={{ color: 'var(--sh-slate-600)' }}>Subtotal:</span>
                                <strong className="fw-600">${subtotal.toFixed(2)}</strong>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span style={{ color: 'var(--sh-slate-600)' }}>Tax (10%):</span>
                                <strong className="fw-600">${tax.toFixed(2)}</strong>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span style={{ color: 'var(--sh-slate-600)' }}>Shipping:</span>
                                <strong className="fw-600">
                                    {shipping === 0 ? (
                                        <span style={{ color: 'var(--sh-emerald)' }}>FREE</span>
                                    ) : (
                                        `$${shipping.toFixed(2)}`
                                    )}
                                </strong>
                            </div>

                            <div className="pro-divider" />

                            <div className="d-flex justify-content-between mb-4">
                                <h5 className="fw-700 mb-0">Total:</h5>
                                <h5 className="fw-800 gradient-text mb-0">${total.toFixed(2)}</h5>
                            </div>
                            <div className="d-grid">
                                <Link to="/checkout" className="btn btn-gradient btn-lg" style={{ borderRadius: '50px' }}>
                                    Proceed to Checkout <i className="bi bi-arrow-right ms-2" />
                                </Link>
                            </div>

                            {subtotal < 100 && (
                                <div className="mt-4 p-3 rounded-3" style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.06), rgba(99,102,241,0.06))' }}>
                                    <div className="d-flex align-items-center gap-2 mb-2">
                                        <i className="bi bi-truck" style={{ color: 'var(--sh-indigo)' }} />
                                        <small className="fw-600" style={{ color: 'var(--sh-slate-700)', fontSize: '0.82rem' }}>
                                            Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                                        </small>
                                    </div>
                                    <div
                                        className="rounded-pill overflow-hidden"
                                        style={{ height: '6px', background: 'var(--sh-slate-200)' }}
                                    >
                                        <div
                                            className="h-100 rounded-pill"
                                            style={{
                                                width: `${freeShippingProgress}%`,
                                                background: 'var(--sh-gradient-primary)',
                                                transition: 'width 0.5s ease'
                                            }}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
