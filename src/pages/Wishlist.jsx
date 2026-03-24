import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

const Wishlist = () => {
    // Placeholder wishlist items (client-side only for now)
    const [wishlistItems, setWishlistItems] = useState([
        { id: 1, name: 'Wireless Bluetooth Headphones', price: 79.99, originalPrice: 129.99, image: 'https://picsum.photos/seed/w1/400/400', rating: 4.5 },
        { id: 2, name: 'Premium Leather Wallet', price: 49.99, originalPrice: 69.99, image: 'https://picsum.photos/seed/w2/400/400', rating: 4.8 },
        { id: 3, name: 'Smart Fitness Watch', price: 199.99, originalPrice: 249.99, image: 'https://picsum.photos/seed/w3/400/400', rating: 4.3 },
        { id: 4, name: 'Organic Cotton T-Shirt', price: 29.99, originalPrice: 39.99, image: 'https://picsum.photos/seed/w4/400/400', rating: 4.6 },
    ]);

    const removeItem = (id) => setWishlistItems(prev => prev.filter(item => item.id !== id));

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <i key={i} className={`bi ${i <= Math.floor(rating) ? 'bi-star-fill' : i - 0.5 <= rating ? 'bi-star-half' : 'bi-star'}`} style={{ color: 'var(--sh-amber)', fontSize: '0.75rem' }} />
            );
        }
        return stars;
    };

    return (
        <>
            <PageHeader title="My Wishlist" icon="bi-heart" subtitle="Items you've saved for later" />
            <div className="container py-4 py-md-5">
                {wishlistItems.length === 0 ? (
                    <div className="text-center py-5 animate-in">
                        <div className="icon-circle mx-auto mb-4" style={{ width: '80px', height: '80px', fontSize: '2rem', background: 'rgba(244,63,94,0.08)', color: 'var(--sh-rose)' }}>
                            <i className="bi bi-heart" />
                        </div>
                        <h4 className="fw-700 mb-3" style={{ color: 'var(--sh-slate-800)' }}>Your wishlist is empty</h4>
                        <p style={{ color: 'var(--sh-slate-500)', maxWidth: '400px', margin: '0 auto' }}>Browse our products and add items you love to your wishlist!</p>
                        <Link to="/shop" className="btn btn-gradient mt-3 px-4" style={{ borderRadius: '50px' }}>
                            <i className="bi bi-bag me-2" />Start Shopping
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                            <p className="mb-0 fw-500" style={{ color: 'var(--sh-slate-600)', fontSize: '0.92rem' }}>
                                <i className="bi bi-heart-fill me-2" style={{ color: 'var(--sh-rose)' }} />{wishlistItems.length} item{wishlistItems.length !== 1 && 's'} saved
                            </p>
                        </div>
                        <div className="row g-3 g-md-4">
                            {wishlistItems.map((item, i) => (
                                <div className="col-6 col-md-4 col-lg-3" key={item.id}>
                                    <div className="pro-card h-100 hover-lift animate-in" style={{ animationDelay: `${i * 0.08}s` }}>
                                        <div className="position-relative overflow-hidden" style={{ borderRadius: 'var(--sh-radius-md) var(--sh-radius-md) 0 0' }}>
                                            <img src={item.image} alt={item.name} className="w-100" style={{ height: '200px', objectFit: 'cover' }} />
                                            <span className="position-absolute top-0 end-0 m-2 badge rounded-pill" style={{ background: 'rgba(244,63,94,0.9)', fontSize: '0.72rem' }}>
                                                {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                                            </span>
                                            <button onClick={() => removeItem(item.id)} className="position-absolute top-0 start-0 m-2 btn btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '30px', height: '30px', background: 'rgba(255,255,255,0.9)', border: 'none', color: 'var(--sh-rose)' }} title="Remove from wishlist">
                                                <i className="bi bi-x-lg" style={{ fontSize: '0.7rem' }} />
                                            </button>
                                        </div>
                                        <div className="p-3">
                                            <h6 className="fw-600 mb-1" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-800)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</h6>
                                            <div className="d-flex align-items-center gap-1 mb-2">{renderStars(item.rating)}<small className="ms-1" style={{ color: 'var(--sh-slate-500)', fontSize: '0.72rem' }}>{item.rating}</small></div>
                                            <div className="d-flex align-items-center gap-2">
                                                <span className="fw-700" style={{ color: 'var(--sh-indigo)', fontSize: '0.95rem' }}>${item.price.toFixed(2)}</span>
                                                <small className="text-decoration-line-through" style={{ color: 'var(--sh-slate-400)' }}>${item.originalPrice.toFixed(2)}</small>
                                            </div>
                                            <button className="btn btn-gradient btn-sm w-100 mt-2 fw-600" style={{ borderRadius: '50px', fontSize: '0.8rem' }}>
                                                <i className="bi bi-cart-plus me-1" />Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

export default Wishlist;
