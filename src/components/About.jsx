import './About.css';

const About = () => {
    const highlights = [
        {
            icon: '🌾',
            number: '5+',
            label: 'Years Experience',
        },
        {
            icon: '👨‍🌾',
            number: '500+',
            label: 'Farmers Served',
        },
        {
            icon: '📦',
            number: '1000+',
            label: 'Products Delivered',
        },
        {
            icon: '🏔️',
            number: '50+',
            label: 'Villages Covered',
        },
    ];

    return (
        <section id="about" className="about section">
            <div className="container">
                <div className="about__grid">
                    <div className="about__content">
                        <span className="about__label">About Us</span>
                        <h2 className="about__title">
                            Empowering Farmers with <span className="text-gradient">Quality Irrigation</span> Solutions
                        </h2>
                        <p className="about__description">
                            <strong>NEW AGRO</strong> is an agricultural trading and irrigation supply business
                            that procures modern irrigation equipment from <strong>authorized manufacturers and wholesalers</strong>,
                            maintains seasonal stock, and distributes products to local farmers based on crop cycles
                            and water-management needs.
                        </p>
                        <p className="about__description">
                            We provide basic guidance on product selection, installation support, and information
                            about applicable government subsidy schemes to make irrigation systems affordable and
                            effective. By ensuring timely availability of quality materials, we help improve crop
                            productivity, reduce water wastage, and promote sustainable agricultural practices.
                        </p>

                        <div className="about__features">
                            <div className="about__feature">
                                <div className="about__feature-icon">✓</div>
                                <span>Authorized Manufacturer Products</span>
                            </div>
                            <div className="about__feature">
                                <div className="about__feature-icon">✓</div>
                                <span>Seasonal Stock Availability</span>
                            </div>
                            <div className="about__feature">
                                <div className="about__feature-icon">✓</div>
                                <span>Installation Support</span>
                            </div>
                            <div className="about__feature">
                                <div className="about__feature-icon">✓</div>
                                <span>Subsidy Scheme Guidance</span>
                            </div>
                        </div>

                        <a href="#contact" className="btn btn-primary">
                            Connect With Us
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                    </div>

                    <div className="about__visual">
                        <div className="about__image-container">
                            <div className="about__image-bg"></div>
                            <div className="about__image-main">
                                <img
                                    src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=500&fit=crop&q=80"
                                    alt="Farmer working with drip irrigation system in agricultural field"
                                    className="about__image"
                                />
                            </div>
                            <div className="about__badge about__badge--1">
                                <span className="about__badge-icon">🏆</span>
                                <span>Trusted Quality</span>
                            </div>
                            <div className="about__badge about__badge--2">
                                <span className="about__badge-icon">🤝</span>
                                <span>Farmer First</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="about__highlights">
                    {highlights.map((item, index) => (
                        <div key={index} className="about__highlight-card">
                            <span className="about__highlight-icon">{item.icon}</span>
                            <span className="about__highlight-number">{item.number}</span>
                            <span className="about__highlight-label">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
