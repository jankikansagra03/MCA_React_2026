import { Link } from 'react-router-dom';
import { products, banners, categories } from '../data/mockData';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const featuredProducts = products.filter(p => p.featured);

    return (
        <>
            {/* Hero Carousel */}
            <div id="heroCarousel" className="carousel slide mb-5" data-bs-ride="carousel">
                <div className="carousel-inner" style={{ borderRadius: '0 0 var(--sh-radius-xl) var(--sh-radius-xl)', overflow: 'hidden' }}>
                    {banners.map((banner, index) => (
                        <div className={`carousel-item ${index === 0 ? 'active' : ''}`} key={banner.id}>
                            <div className="ratio ratio-21x9">
                                <img
                                    className="d-block w-100 h-100 object-fit-cover"
                                    src={banner.image}
                                    alt={banner.title}
                                />
                            </div>
                            <div
                                className="carousel-caption d-none d-md-block rounded-4 p-4 p-lg-5"
                                style={{
                                    background: 'rgba(255,255,255,0.92)',
                                    backdropFilter: 'blur(16px)',
                                    border: '1px solid rgba(255,255,255,0.5)',
                                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                                }}
                            >
                                <h2 className="fw-800 gradient-text mb-2" style={{ fontSize: '1.75rem' }}>{banner.title}</h2>
                                <p className="mb-3" style={{ color: 'var(--sh-slate-600)' }}>{banner.subtitle}</p>
                                <button className="btn btn-gradient px-4" style={{ borderRadius: '50px' }}>
                                    {banner.cta} <i className="bi bi-arrow-right ms-2" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>

            <div className="container">
                {/* Categories Section */}
                <section className="mb-5 pb-3" style={{ paddingTop: '1rem' }}>
                    <div className="text-center mb-5">
                        <h2 className="fw-800 gradient-text section-header section-header-center" style={{ fontSize: '2rem', letterSpacing: '-0.5px' }}>
                            Shop by Category
                        </h2>
                    </div>
                    <div className="row g-4">
                        {categories.map((category, i) => (
                            <div className="col-6 col-md-4 col-lg-2 animate-in" key={category.id} style={{ animationDelay: `${i * 0.1}s` }}>
                                <div
                                    className="pro-card text-center h-100"
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className="d-flex flex-column justify-content-center p-4" style={{ gap: '0.75rem' }}>
                                        <div className="mx-auto">
                                            <span
                                                className="icon-circle"
                                                style={{ width: '56px', height: '56px' }}
                                            >
                                                <i className={`${category.icon}`} style={{ fontSize: '1.3rem' }} />
                                            </span>
                                        </div>
                                        <h5 className="fw-600 mb-0" style={{ fontSize: '0.9rem', color: 'var(--sh-slate-700)' }}>
                                            {category.name}
                                        </h5>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Featured Products */}
                <section className="mb-5 pb-3" style={{ paddingTop: '1rem' }}>
                    <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4 mb-md-5">
                        <h2 className="fw-800 gradient-text mb-0 section-header" style={{ fontSize: '1.75rem', letterSpacing: '-0.5px' }}>
                            Featured Products
                        </h2>
                        <Link to="/shop" className="btn btn-gradient-outline fw-600" style={{ borderRadius: '50px', fontSize: '0.85rem' }}>
                            View All <i className="bi bi-arrow-right ms-1" />
                        </Link>
                    </div>
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
                        {featuredProducts.map((product, i) => (
                            <div className="col" key={product.id}>
                                <ProductCard product={product} animDelay={i * 0.1} />
                            </div>
                        ))}
                    </div>
                </section>

                {/* Features Section */}
                <section className="mb-5 pb-4" style={{ paddingTop: '2rem' }}>
                    <div className="row g-4">
                        {[
                            { icon: 'bi-truck', title: 'Free Shipping', desc: 'On orders over $100', color: 'var(--sh-indigo)' },
                            { icon: 'bi-arrow-repeat', title: 'Easy Returns', desc: '30-day return policy', color: 'var(--sh-violet)' },
                            { icon: 'bi-shield-check', title: 'Secure Payment', desc: '100% secure transactions', color: 'var(--sh-emerald)' },
                            { icon: 'bi-headset', title: '24/7 Support', desc: 'Dedicated customer service', color: 'var(--sh-sky)' }
                        ].map((feature, i) => (
                            <div className="col-md-3 animate-in" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="pro-card text-center h-100">
                                    <div className="p-4 d-flex flex-column align-items-center" style={{ gap: '0.75rem' }}>
                                        <span
                                            className="icon-circle"
                                            style={{ background: `linear-gradient(135deg, ${feature.color}15, ${feature.color}20)`, color: feature.color }}
                                        >
                                            <i className={`bi ${feature.icon}`} style={{ fontSize: '1.4rem' }} />
                                        </span>
                                        <h5 className="fw-600 mb-0" style={{ fontSize: '1rem', color: 'var(--sh-slate-800)' }}>{feature.title}</h5>
                                        <p className="mb-0" style={{ fontSize: '0.88rem', color: 'var(--sh-slate-500)' }}>{feature.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Newsletter CTA */}
                <section className="mb-5 animate-in">
                    <div
                        className="rounded-4 p-5 text-center text-white position-relative overflow-hidden"
                        style={{
                            background: 'var(--sh-gradient-primary)',
                            boxShadow: '0 10px 40px rgba(99, 102, 241, 0.3)'
                        }}
                    >
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <h3 className="fw-800 mb-2" style={{ fontSize: '1.75rem' }}>Stay Updated</h3>
                            <p className="mb-4" style={{ opacity: 0.85, maxWidth: '500px', margin: '0 auto' }}>
                                Get the latest deals and new arrivals delivered to your inbox.
                            </p>
                            <div className="d-flex justify-content-center gap-2 flex-wrap">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="form-control"
                                    style={{
                                        maxWidth: '320px',
                                        borderRadius: '50px',
                                        border: '2px solid rgba(255,255,255,0.3)',
                                        background: 'rgba(255,255,255,0.15)',
                                        color: '#fff',
                                        padding: '0.6rem 1.25rem'
                                    }}
                                />
                                <button
                                    className="btn px-4"
                                    style={{
                                        background: '#fff',
                                        color: 'var(--sh-indigo)',
                                        fontWeight: 700,
                                        borderRadius: '50px'
                                    }}
                                >
                                    Subscribe <i className="bi bi-arrow-right ms-1" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default Home;
