import './Services.css';

const Services = () => {
    const services = [
        {
            icon: (
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" fill="#E3F2FD" />
                    <path d="M32 12 L32 20" stroke="#1565C0" strokeWidth="3" strokeLinecap="round" />
                    <path d="M26 22 L32 20 L38 22" stroke="#1565C0" strokeWidth="2" fill="none" />
                    <ellipse cx="24" cy="28" rx="3" ry="5" fill="#42A5F5" />
                    <ellipse cx="32" cy="26" rx="3" ry="5" fill="#42A5F5" />
                    <ellipse cx="40" cy="28" rx="3" ry="5" fill="#42A5F5" />
                    <path d="M20 40 Q32 48 44 40" stroke="#2E7D32" strokeWidth="3" fill="none" />
                    <path d="M32 40 L32 52" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="32" cy="38" r="6" fill="#4CAF50" />
                </svg>
            ),
            title: 'Drip Irrigation Systems',
            description: 'We supply high-efficiency drip systems from authorized manufacturers. Delivers water directly to plant roots, reducing waste by up to 50%.',
            features: ['Authorized Products', 'Seasonal Stock', 'Installation Support'],
        },
        {
            icon: (
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" fill="#E8F5E9" />
                    <circle cx="32" cy="28" r="8" fill="#1565C0" />
                    <path d="M24 28 L16 36" stroke="#42A5F5" strokeWidth="2" />
                    <path d="M40 28 L48 36" stroke="#42A5F5" strokeWidth="2" />
                    <path d="M28 35 L24 48" stroke="#42A5F5" strokeWidth="2" />
                    <path d="M36 35 L40 48" stroke="#42A5F5" strokeWidth="2" />
                    <ellipse cx="16" cy="38" rx="2" ry="4" fill="#64B5F6" />
                    <ellipse cx="48" cy="38" rx="2" ry="4" fill="#64B5F6" />
                    <ellipse cx="24" cy="50" rx="2" ry="4" fill="#64B5F6" />
                    <ellipse cx="40" cy="50" rx="2" ry="4" fill="#64B5F6" />
                    <path d="M32 36 L32 52" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" />
                </svg>
            ),
            title: 'Sprinkler Systems',
            description: 'Quality sprinkler systems from trusted wholesalers for even water distribution. Ideal for orchards, vegetable farms, and flower cultivation.',
            features: ['Quality Products', 'Crop-Based Selection', 'Setup Guidance'],
        },
        {
            icon: (
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" fill="#FFF3E0" />
                    <rect x="14" y="28" width="36" height="8" rx="4" fill="#795548" />
                    <rect x="14" y="40" width="36" height="8" rx="4" fill="#8D6E63" />
                    <circle cx="20" cy="32" r="3" fill="#5D4037" />
                    <circle cx="32" cy="32" r="3" fill="#5D4037" />
                    <circle cx="44" cy="32" r="3" fill="#5D4037" />
                    <circle cx="20" cy="44" r="3" fill="#5D4037" />
                    <circle cx="32" cy="44" r="3" fill="#5D4037" />
                    <circle cx="44" cy="44" r="3" fill="#5D4037" />
                    <path d="M20 32 L20 24" stroke="#42A5F5" strokeWidth="2" />
                    <path d="M32 32 L32 24" stroke="#42A5F5" strokeWidth="2" />
                    <path d="M44 32 L44 24" stroke="#42A5F5" strokeWidth="2" />
                </svg>
            ),
            title: 'Pipes & Fittings',
            description: 'Complete range of HDPE pipes, PVC fittings, and connectors stocked seasonally. We help you select the right sizes for your irrigation network.',
            features: ['Multiple Sizes', 'Timely Availability', 'Selection Guidance'],
        },
        {
            icon: (
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" fill="#E8F5E9" />
                    <rect x="20" y="16" width="24" height="32" rx="2" fill="#4CAF50" />
                    <rect x="24" y="20" width="16" height="8" fill="white" />
                    <line x1="24" y1="32" x2="40" y2="32" stroke="white" strokeWidth="2" />
                    <line x1="24" y1="36" x2="40" y2="36" stroke="white" strokeWidth="2" />
                    <line x1="24" y1="40" x2="36" y2="40" stroke="white" strokeWidth="2" />
                    <circle cx="46" cy="18" r="8" fill="#FF8F00" />
                    <text x="46" y="22" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">%</text>
                </svg>
            ),
            title: 'Subsidy Guidance',
            description: 'Expert assistance in accessing government subsidy schemes like PMKSY, reducing farmers\' upfront costs by up to 55%.',
            features: ['PMKSY Scheme', 'Documentation Help', 'Cost Savings'],
        },
        {
            icon: (
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" fill="#E3F2FD" />
                    <path d="M20 44 L32 24 L44 44" fill="#2E7D32" />
                    <circle cx="32" cy="32" r="4" fill="#1565C0" />
                    <path d="M32 28 L32 16" stroke="#42A5F5" strokeWidth="2" />
                    <path d="M28 20 L32 16 L36 20" stroke="#42A5F5" strokeWidth="2" fill="none" />
                    <ellipse cx="32" cy="14" rx="2" ry="3" fill="#64B5F6" />
                </svg>
            ),
            title: 'Farm Accessories',
            description: 'Essential farming accessories including valves, filters, fertigation units, and controllers for complete irrigation management.',
            features: ['Quality Filters', 'Fertigation Units', 'Controllers'],
        },
        {
            icon: (
                <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="32" cy="32" r="30" fill="#FFF8E1" />
                    <circle cx="32" cy="28" r="12" fill="#FF8F00" />
                    <path d="M26 28 L30 32 L38 24" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M18 44 L32 36 L46 44" stroke="#795548" strokeWidth="3" fill="none" />
                    <circle cx="18" cy="44" r="3" fill="#8D6E63" />
                    <circle cx="46" cy="44" r="3" fill="#8D6E63" />
                </svg>
            ),
            title: 'Installation Support',
            description: 'Basic guidance on product selection and installation support to ensure your irrigation system is set up correctly for optimal performance.',
            features: ['Product Selection', 'Setup Guidance', 'Usage Tips'],
        },
    ];

    return (
        <section id="services" className="services section">
            <div className="container">
                <div className="section-header">
                    <span className="services__label">Our Services</span>
                    <h2 className="section-title">Comprehensive Irrigation Solutions</h2>
                    <p className="section-subtitle">
                        From premium equipment supply to technical guidance, we provide end-to-end
                        irrigation solutions for modern farming needs.
                    </p>
                </div>

                <div className="services__grid">
                    {services.map((service, index) => (
                        <div key={index} className="services__card card">
                            <div className="services__icon">{service.icon}</div>
                            <h3 className="services__title">{service.title}</h3>
                            <p className="services__description">{service.description}</p>
                            <div className="services__features">
                                {service.features.map((feature, i) => (
                                    <span key={i} className="services__feature">{feature}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
