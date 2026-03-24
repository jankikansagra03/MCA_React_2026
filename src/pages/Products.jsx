import { useState } from 'react';
import { products, categories } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import PageHeader from '../components/PageHeader';

const Products = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [sortBy, setSortBy] = useState('featured');
    const [priceRange, setPriceRange] = useState([0, 300]);

    let filteredProducts = products;
    if (selectedCategory !== 'All') {
        filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
    }
    filteredProducts = filteredProducts.filter(
        p => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-low': return a.price - b.price;
            case 'price-high': return b.price - a.price;
            case 'rating': return b.rating - a.rating;
            default: return b.featured - a.featured;
        }
    });

    return (
        <div className="container py-4 py-md-5">
            <PageHeader
                title="Shop"
                subtitle="Discover curated products with trusted quality and fast delivery."
                icon="bi-bag-check"
            />

            <div className="row">
                {/* Sidebar Filters */}
                <div className="col-lg-2 mb-4">
                    <div className="gradient-border-card animate-in">
                        <div className="p-4">
                            <h5 className="fw-700 mb-4 gradient-text" style={{ fontSize: '1.05rem' }}>
                                <i className="bi bi-funnel me-2" />Filters
                            </h5>

                            {/* Category */}
                            <div className="mb-4">
                                <h6 className="fw-600 mb-2" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-600)' }}>Category</h6>
                                <select
                                    className="form-select pro-input"
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    style={{ fontSize: '0.9rem' }}
                                >
                                    <option value="All">All</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.name}>{cat.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Price Range */}
                            <div className="mb-4">
                                <h6 className="fw-600 mb-2" style={{ fontSize: '0.85rem', color: 'var(--sh-slate-600)' }}>Price Range</h6>
                                <input
                                    type="range"
                                    className="form-range"
                                    min="0"
                                    max="300"
                                    value={priceRange[1]}
                                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                                    style={{ accentColor: 'var(--sh-indigo)' }}
                                />
                                <div className="d-flex justify-content-between">
                                    <small className="fw-600" style={{ color: 'var(--sh-slate-500)' }}>${priceRange[0]}</small>
                                    <small className="fw-600 gradient-text">${priceRange[1]}</small>
                                </div>
                            </div>

                            {/* Reset */}
                            <button
                                className="btn btn-gradient-outline w-100"
                                onClick={() => {
                                    setSelectedCategory('All');
                                    setPriceRange([0, 300]);
                                }}
                                style={{ fontSize: '0.85rem', borderRadius: '50px' }}
                            >
                                <i className="bi bi-arrow-counterclockwise me-1" />Reset
                            </button>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="col-lg-10">
                    <div className="d-flex justify-content-between align-items-center mb-4 animate-in">
                        <p className="mb-0 fw-500" style={{ color: 'var(--sh-slate-500)', fontSize: '0.9rem' }}>
                            Showing <span className="fw-700 gradient-text">{sortedProducts.length}</span> products
                        </p>
                        <select
                            className="form-select pro-input"
                            style={{ width: 'auto', fontSize: '0.9rem' }}
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                        </select>
                    </div>

                    {sortedProducts.length > 0 ? (
                        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                            {sortedProducts.map((product, i) => (
                                <div className="col" key={product.id}>
                                    <ProductCard product={product} animDelay={i * 0.05} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-5 animate-in">
                            <span className="icon-circle-lg icon-circle mb-3" style={{ background: 'rgba(99,102,241,0.06)' }}>
                                <i className="bi bi-inbox" />
                            </span>
                            <p style={{ color: 'var(--sh-slate-500)' }} className="mt-3">No products found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
