import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero__bg">
                <div className="hero__bg-pattern"></div>
                <div className="hero__bg-gradient"></div>
            </div>

            <div className="container hero__container">
                <div className="hero__content">
                    <div className="hero__badge animate-fade-down">
                        <span className="hero__badge-icon">🌱</span>
                        <span>Trusted by 500+ Farmers in Himachal Pradesh</span>
                    </div>

                    <h1 className="hero__title animate-fade-up">
                        Modern <span className="text-gradient">Irrigation Solutions</span> for Smart Farming
                    </h1>

                    <p className="hero__description animate-fade-up delay-1">
                        Your trusted source for modern irrigation equipment—drip systems, sprinklers,
                        pipes, fittings, and accessories. We maintain seasonal stock and provide guidance
                        on product selection, installation, and government subsidy schemes.
                    </p>

                    <div className="hero__cta animate-fade-up delay-2">
                        <a href="#products" className="btn btn-primary btn-lg">
                            <span>Explore Products</span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </a>
                        <a href="#contact" className="btn btn-secondary btn-lg">
                            <span>Get Free Quote</span>
                        </a>
                    </div>

                    <div className="hero__stats animate-fade-up delay-3">
                        <div className="hero__stat">
                            <span className="hero__stat-number">500+</span>
                            <span className="hero__stat-label">Happy Farmers</span>
                        </div>
                        <div className="hero__stat-divider"></div>
                        <div className="hero__stat">
                            <span className="hero__stat-number">50%</span>
                            <span className="hero__stat-label">Water Saved</span>
                        </div>
                        <div className="hero__stat-divider"></div>
                        <div className="hero__stat">
                            <span className="hero__stat-number">30%</span>
                            <span className="hero__stat-label">Yield Increase</span>
                        </div>
                    </div>
                </div>

                <div className="hero__visual animate-fade-left delay-2">
                    <div className="hero__image-wrapper">
                        <div className="hero__image-card hero__image-card--1">
                            <div className="hero__image-icon">💧</div>
                            <span>Drip Irrigation</span>
                        </div>
                        <div className="hero__image-card hero__image-card--2">
                            <div className="hero__image-icon">🌾</div>
                            <span>Smart Farming</span>
                        </div>
                        <div className="hero__image-card hero__image-card--3">
                            <div className="hero__image-icon">📋</div>
                            <span>Govt. Subsidy</span>
                        </div>
                        <div className="hero__main-visual">
                            <img
                                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=600&fit=crop&q=80"
                                alt="Modern irrigation system on a farm field with sprinklers in action"
                                className="hero__image"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="hero__scroll">
                <a href="#about" className="hero__scroll-btn">
                    <span>Scroll Down</span>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                </a>
            </div>
        </section>
    );
};

export default Hero;
