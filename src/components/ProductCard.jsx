import { Link } from 'react-router-dom';
import { useCart } from '../context/useCart';

const ProductCard = ({ product, animDelay = 0 }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product);
    };

    return (
        <div
            className="pro-card h-100 animate-in"
            style={{ animationDelay: `${animDelay}s` }}
        >
            {/* Image Container */}
            <Link
                to={`/product/${product.id}`}
                className="text-decoration-none d-block position-relative overflow-hidden"
                style={{ aspectRatio: '4/3' }}
            >
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-100 h-100"
                    style={{
                        objectFit: 'cover',
                        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                />
                {product.featured && (
                    <span
                        className="position-absolute top-0 start-0 m-3 pro-badge"
                        style={{
                            background: 'var(--sh-gradient-primary)',
                            color: '#fff',
                            fontSize: '0.7rem',
                            padding: '5px 12px'
                        }}
                    >
                        <i className="bi bi-star-fill" style={{ fontSize: '0.6rem' }} /> Featured
                    </span>
                )}
            </Link>

            {/* Content */}
            <div className="d-flex flex-column p-4" style={{ gap: '0.5rem' }}>
                <Link to={`/product/${product.id}`} className="text-decoration-none">
                    <h5
                        className="mb-0 fw-600"
                        style={{
                            fontSize: '0.95rem',
                            lineHeight: '1.4',
                            color: 'var(--sh-slate-800)',
                            transition: 'color 0.3s ease'
                        }}
                    >
                        {product.name}
                    </h5>
                </Link>

                {/* Rating */}
                <div className="d-flex align-items-center gap-2">
                    <div className="d-flex gap-0">
                        {[...Array(5)].map((_, i) => (
                            <i
                                key={i}
                                className={`bi bi-star${i < Math.floor(product.rating) ? '-fill' : ''}`}
                                style={{
                                    fontSize: '0.75rem',
                                    color: i < Math.floor(product.rating) ? 'var(--sh-amber)' : 'var(--sh-slate-300)'
                                }}
                            />
                        ))}
                    </div>
                    <small style={{ fontSize: '0.78rem', color: 'var(--sh-slate-400)' }}>
                        ({product.reviews})
                    </small>
                </div>

                {/* Price + Cart */}
                <div className="d-flex justify-content-between align-items-center mt-auto pt-2">
                    <span
                        className="fw-700 gradient-text"
                        style={{ fontSize: '1.15rem' }}
                    >
                        ${product.price.toFixed(2)}
                    </span>
                    <button
                        className="btn btn-gradient d-flex align-items-center gap-1"
                        onClick={handleAddToCart}
                        style={{
                            fontSize: '0.82rem',
                            borderRadius: '50px',
                            padding: '0.4rem 1rem'
                        }}
                    >
                        <i className="bi bi-cart-plus" style={{ fontSize: '0.9rem' }} />
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
