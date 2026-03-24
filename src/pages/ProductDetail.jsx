import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/mockData';
import { useCart } from '../context/useCart';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <div className="container py-5 text-center animate-in">
                <span className="icon-circle-lg icon-circle mb-4">
                    <i className="bi bi-exclamation-triangle" />
                </span>
                <h2 className="fw-700 gradient-text">Product not found</h2>
                <Link to="/products" className="btn btn-gradient mt-3 px-4" style={{ borderRadius: '50px' }}>
                    Back to Products
                </Link>
            </div>
        );
    }

    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setQuantity(1);
    };

    return (
        <div className="container py-4 py-md-5">
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb" className="mb-4 animate-in">
                <ol className="breadcrumb" style={{ fontSize: '0.88rem' }}>
                    <li className="breadcrumb-item"><Link to="/" className="text-decoration-none" style={{ color: 'var(--sh-indigo)' }}>Home</Link></li>
                    <li className="breadcrumb-item"><Link to="/products" className="text-decoration-none" style={{ color: 'var(--sh-indigo)' }}>Products</Link></li>
                    <li className="breadcrumb-item active" style={{ color: 'var(--sh-slate-500)' }}>{product.name}</li>
                </ol>
            </nav>

            {/* Product Details */}
            <div className="row mb-5 g-5">
                <div className="col-md-6 animate-in">
                    <div className="pro-card overflow-hidden" style={{ padding: '0' }}>
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-100"
                            style={{
                                maxHeight: '500px',
                                objectFit: 'cover',
                                transition: 'transform 0.5s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    </div>
                </div>

                <div className="col-md-6 animate-in" style={{ animationDelay: '0.15s' }}>
                    <h1 className="fw-800 mb-3" style={{ fontSize: '1.75rem', color: 'var(--sh-slate-900)', letterSpacing: '-0.5px' }}>
                        {product.name}
                    </h1>

                    {/* Rating */}
                    <div className="d-flex align-items-center gap-2 mb-3">
                        <div className="d-flex gap-1">
                            {[...Array(5)].map((_, i) => (
                                <i
                                    key={i}
                                    className={`bi bi-star${i < Math.floor(product.rating) ? '-fill' : ''}`}
                                    style={{ fontSize: '1rem', color: i < Math.floor(product.rating) ? 'var(--sh-amber)' : 'var(--sh-slate-300)' }}
                                />
                            ))}
                        </div>
                        <span style={{ color: 'var(--sh-slate-500)', fontSize: '0.9rem' }}>
                            {product.rating} ({product.reviews} reviews)
                        </span>
                    </div>

                    {/* Price */}
                    <h2 className="gradient-text fw-800 mb-3" style={{ fontSize: '2rem' }}>
                        ${product.price.toFixed(2)}
                    </h2>

                    {/* Stock */}
                    <div className="mb-3">
                        {product.inStock ? (
                            <span className="pro-badge pro-badge-success"><i className="bi bi-check-circle-fill" /> In Stock</span>
                        ) : (
                            <span className="pro-badge pro-badge-danger"><i className="bi bi-x-circle-fill" /> Out of Stock</span>
                        )}
                    </div>

                    {/* Description */}
                    <p className="mb-4" style={{ lineHeight: '1.8', color: 'var(--sh-slate-600)', fontSize: '0.95rem' }}>
                        {product.description}
                    </p>

                    {/* Category */}
                    <p className="mb-4">
                        <span className="fw-600" style={{ color: 'var(--sh-slate-700)' }}>Category:</span>
                        <span className="pro-badge pro-badge-primary ms-2">{product.category}</span>
                    </p>

                    {/* Quantity */}
                    <div className="d-flex align-items-center gap-3 mb-4">
                        <label className="fw-600" style={{ color: 'var(--sh-slate-700)', fontSize: '0.9rem' }}>Quantity:</label>
                        <select
                            className="form-select pro-input"
                            value={quantity}
                            onChange={(e) => setQuantity(parseInt(e.target.value))}
                            style={{ width: '80px' }}
                        >
                            {[...Array(10)].map((_, i) => (
                                <option key={i + 1} value={i + 1}>{i + 1}</option>
                            ))}
                        </select>
                    </div>

                    {/* Actions */}
                    <div className="d-flex gap-3 flex-wrap">
                        <button
                            className="btn btn-gradient btn-lg px-5"
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                            style={{ borderRadius: '50px', fontSize: '0.95rem' }}
                        >
                            <i className="bi bi-cart-plus me-2" />
                            Add to Cart
                        </button>
                        <button
                            className="btn btn-gradient-outline btn-lg px-3"
                            style={{ borderRadius: '50px' }}
                        >
                            <i className="bi bi-heart" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="animate-in" style={{ animationDelay: '0.3s' }}>
                    <h3 className="fw-800 gradient-text mb-4 section-header" style={{ fontSize: '1.5rem' }}>
                        Related Products
                    </h3>
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                        {relatedProducts.map((prod, i) => (
                            <div className="col" key={prod.id}>
                                <ProductCard product={prod} animDelay={i * 0.1} />
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProductDetail;
