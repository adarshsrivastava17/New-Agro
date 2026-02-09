import './Products.css';

const Products = () => {
    const products = [
        {
            name: 'Inline Drip Tubes',
            category: 'Drip Irrigation',
            description: 'Pre-fitted emitters at regular intervals for uniform water distribution',
            image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop&q=80',
        },
        {
            name: 'Micro Sprinklers',
            category: 'Sprinkler System',
            description: 'Low-flow sprinklers ideal for orchards and nurseries',
            image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=300&fit=crop&q=80',
        },
        {
            name: 'HDPE Pipes',
            category: 'Pipes & Fittings',
            description: 'High-density polyethylene pipes for main water lines',
            image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=300&fit=crop&q=80',
        },
        {
            name: 'Drip Emitters',
            category: 'Drip Irrigation',
            description: 'Pressure-compensating emitters for even water flow',
            image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=300&fit=crop&q=80',
        },
        {
            name: 'Rain Guns',
            category: 'Sprinkler System',
            description: 'High-pressure sprinklers for large area coverage',
            image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&q=80',
        },
        {
            name: 'Fertigation Units',
            category: 'Accessories',
            description: 'Precision fertilizer injection systems',
            image: 'https://agri-inject.com/wp-content/uploads/2022/04/gfx-agriculture@3x-1024x630.png',
        },
        {
            name: 'Disc Filters',
            category: 'Accessories',
            description: 'High-capacity filters for clean water supply',
            image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&h=300&fit=crop&q=80',
        },
        {
            name: 'Ball Valves',
            category: 'Fittings',
            description: 'Durable ball valves for flow control',
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&q=80',
        },
    ];

    return (
        <section id="products" className="products section bg-surface">
            <div className="container">
                <div className="section-header">
                    <span className="products__label">Our Products</span>
                    <h2 className="section-title">Quality Irrigation Equipment</h2>
                    <p className="section-subtitle">
                        We stock a comprehensive range of irrigation equipment from trusted brands,
                        ensuring reliability and long-term performance.
                    </p>
                </div>

                <div className="products__grid">
                    {products.map((product, index) => (
                        <div key={index} className="products__card">
                            <div className="products__image">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="products__img"
                                />
                            </div>
                            <div className="products__content">
                                <span className="products__category">{product.category}</span>
                                <h3 className="products__name">{product.name}</h3>
                                <p className="products__description">{product.description}</p>
                            </div>
                            <a href="#contact" className="products__link">
                                <span>Get Quote</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    ))}
                </div>

                <div className="products__cta">
                    <p>Looking for something specific? We can source any irrigation equipment you need.</p>
                    <a href="#contact" className="btn btn-primary">
                        Request Custom Quote
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Products;
