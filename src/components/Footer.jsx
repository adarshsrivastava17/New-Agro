import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        quickLinks: [
            { label: 'Home', href: '#home' },
            { label: 'About Us', href: '#about' },
            { label: 'Services', href: '#services' },
            { label: 'Products', href: '#products' },
            { label: 'Contact', href: '#contact' },
        ],
        services: [
            { label: 'Drip Irrigation', href: '#services' },
            { label: 'Sprinkler Systems', href: '#services' },
            { label: 'Pipes & Fittings', href: '#services' },
            { label: 'Subsidy Guidance', href: '#services' },
        ],
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <a href="#home" className="footer__logo">
                            <div className="footer__logo-icon">
                                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20 5 Q30 12 28 22 Q26 30 20 35 Q14 30 12 22 Q10 12 20 5" fill="currentColor" />
                                    <path d="M20 15 L20 38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                                    <circle cx="12" cy="32" r="4" fill="#42A5F5" opacity="0.8" />
                                    <circle cx="28" cy="32" r="4" fill="#42A5F5" opacity="0.8" />
                                </svg>
                            </div>
                            <div>
                                <span className="footer__brand-name">NEW AGRO</span>
                                <span className="footer__brand-tagline">Irrigation Solutions</span>
                            </div>
                        </a>
                        <p className="footer__description">
                            Empowering farmers in Himachal Pradesh with modern irrigation solutions
                            for sustainable and productive agriculture.
                        </p>
                        <div className="footer__social">
                            <a href="#" className="footer__social-link" aria-label="Facebook">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                                </svg>
                            </a>
                            <a href="#" className="footer__social-link" aria-label="Instagram">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="2" width="20" height="20" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="18" cy="6" r="1.5" />
                                </svg>
                            </a>
                            <a href="#" className="footer__social-link" aria-label="WhatsApp">
                                <svg viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div className="footer__links">
                        <h4 className="footer__links-title">Quick Links</h4>
                        <ul className="footer__links-list">
                            {footerLinks.quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer__links">
                        <h4 className="footer__links-title">Our Services</h4>
                        <ul className="footer__links-list">
                            {footerLinks.services.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer__contact">
                        <h4 className="footer__links-title">Contact Info</h4>
                        <div className="footer__contact-item">
                            <span className="footer__contact-icon">📍</span>
                            <span>Sirmaur District, Himachal Pradesh</span>
                        </div>
                        <div className="footer__contact-item">
                            <span className="footer__contact-icon">📞</span>
                            <span>+91 9816997333</span>
                        </div>
                        <div className="footer__contact-item">
                            <span className="footer__contact-icon">✉️</span>
                            <span>sanjusharma2804@gmail.com</span>
                        </div>
                        <div className="footer__contact-item">
                            <span className="footer__contact-icon">⏰</span>
                            <span>Mon-Sat: 9AM - 6PM</span>
                        </div>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {currentYear} NEW AGRO. All rights reserved. | Operated by Smt. Shyama Devi
                    </p>
                    <p className="footer__tagline">
                        Growing Together for a Greener Tomorrow
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
