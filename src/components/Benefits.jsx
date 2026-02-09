import './Benefits.css';

const Benefits = () => {
    const benefits = [
        {
            icon: '💰',
            title: 'Government Subsidies',
            description: 'We provide information about applicable subsidy schemes like PMKSY to make irrigation systems affordable for farmers.',
            highlight: 'Up to 55% Off',
        },
        {
            icon: '💧',
            title: 'Water Conservation',
            description: 'Drip irrigation reduces water usage by 30-50% compared to traditional methods, making farming sustainable even in water-scarce regions.',
            highlight: '50% Water Saved',
        },
        {
            icon: '🌾',
            title: 'Increased Productivity',
            description: 'Precise water and nutrient delivery leads to 20-50% higher crop yields, directly improving your farm income.',
            highlight: '50% More Yield',
        },
        {
            icon: '🌡️',
            title: 'Climate Resilience',
            description: 'Modern irrigation helps crops withstand drought and changing weather patterns, protecting your investment year-round.',
            highlight: 'Weather Proof',
        },
    ];

    const subsidySchemes = [
        {
            name: 'PMKSY',
            fullName: 'Pradhan Mantri Krishi Sinchayee Yojana',
            subsidy: '55%',
        },
        {
            name: 'State Scheme',
            fullName: 'Himachal Pradesh Agriculture Department',
            subsidy: '50%',
        },
        {
            name: 'MIDH',
            fullName: 'Mission for Integrated Development of Horticulture',
            subsidy: '40%',
        },
    ];

    return (
        <section id="benefits" className="benefits section">
            <div className="container">
                <div className="section-header">
                    <span className="benefits__label">Why Choose Us</span>
                    <h2 className="section-title">Benefits of Modern Irrigation</h2>
                    <p className="section-subtitle">
                        Transform your farming with smart irrigation solutions and government support
                        that make the investment affordable.
                    </p>
                </div>

                <div className="benefits__grid">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="benefits__card">
                            <div className="benefits__icon">{benefit.icon}</div>
                            <div className="benefits__highlight">{benefit.highlight}</div>
                            <h3 className="benefits__title">{benefit.title}</h3>
                            <p className="benefits__description">{benefit.description}</p>
                        </div>
                    ))}
                </div>

                <div className="benefits__subsidy">
                    <div className="benefits__subsidy-content">
                        <h3 className="benefits__subsidy-title">
                            <span className="benefits__subsidy-icon">📋</span>
                            Government Subsidy Schemes
                        </h3>
                        <p className="benefits__subsidy-text">
                            We provide information about various government subsidy schemes that help make
                            irrigation equipment affordable, significantly reducing your upfront costs.
                        </p>
                    </div>

                    <div className="benefits__schemes">
                        {subsidySchemes.map((scheme, index) => (
                            <div key={index} className="benefits__scheme">
                                <div className="benefits__scheme-header">
                                    <span className="benefits__scheme-name">{scheme.name}</span>
                                    <span className="benefits__scheme-subsidy">{scheme.subsidy}</span>
                                </div>
                                <span className="benefits__scheme-full">{scheme.fullName}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="benefits__stats">
                    <div className="benefits__stat">
                        <div className="benefits__stat-icon">💵</div>
                        <div className="benefits__stat-content">
                            <span className="benefits__stat-number">₹2 Lakh+</span>
                            <span className="benefits__stat-label">Average Savings per Farmer</span>
                        </div>
                    </div>
                    <div className="benefits__stat">
                        <div className="benefits__stat-icon">📄</div>
                        <div className="benefits__stat-content">
                            <span className="benefits__stat-number">Seasonal</span>
                            <span className="benefits__stat-label">Stock Availability</span>
                        </div>
                    </div>
                    <div className="benefits__stat">
                        <div className="benefits__stat-icon">⏱️</div>
                        <div className="benefits__stat-content">
                            <span className="benefits__stat-number">30 Days</span>
                            <span className="benefits__stat-label">Quick Subsidy Processing</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Benefits;
