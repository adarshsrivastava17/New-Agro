import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        village: '',
        requirement: '',
        message: '',
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const WHATSAPP_NUMBER = '919816997333';

    const handleSubmit = (e) => {
        e.preventDefault();

        // Build WhatsApp message
        let waMessage = `🌱 *New Enquiry - NEW AGRO*\n\n`;
        waMessage += `👤 *Name:* ${formData.name}\n`;
        waMessage += `📞 *Phone:* ${formData.phone}\n`;
        if (formData.village) {
            waMessage += `📍 *Village/Area:* ${formData.village}\n`;
        }
        waMessage += `🛒 *Requirement:* ${formData.requirement}\n`;
        if (formData.message) {
            waMessage += `💬 *Message:* ${formData.message}\n`;
        }

        const encodedMessage = encodeURIComponent(waMessage);
        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

        window.open(whatsappURL, '_blank');

        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
        setFormData({
            name: '',
            phone: '',
            village: '',
            requirement: '',
            message: '',
        });
    };

    const contactInfo = [
        {
            icon: '📍',
            title: 'Location',
            details: ['Sirmaur District', 'Himachal Pradesh, India'],
        },
        {
            icon: '📞',
            title: 'Phone',
            details: ['+91 9816997333', 'Mon-Sat: 9AM - 6PM'],
        },
        {
            icon: '✉️',
            title: 'Email',
            details: ['sanjusharma2804@gmail.com'],
        },
    ];

    const requirements = [
        'Drip Irrigation System',
        'Sprinkler System',
        'Pipes & Fittings',
        'Subsidy Guidance',
        'Complete Irrigation Setup',
        'Other',
    ];

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <div className="section-header">
                    <span className="contact__label">Get In Touch</span>
                    <h2 className="section-title">Contact Us</h2>
                    <p className="section-subtitle">
                        Ready to modernize your farm&apos;s irrigation? Reach out to us for a free
                        consultation and quote.
                    </p>
                </div>

                <div className="contact__grid">
                    <div className="contact__info">
                        <div className="contact__info-cards">
                            {contactInfo.map((info, index) => (
                                <div key={index} className="contact__info-card">
                                    <span className="contact__info-icon">{info.icon}</span>
                                    <div>
                                        <h4 className="contact__info-title">{info.title}</h4>
                                        {info.details.map((detail, i) => (
                                            <p key={i} className="contact__info-detail">{detail}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="contact__map">
                            <div className="contact__map-placeholder">
                                <svg viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M10 70 Q25 40 40 50 T70 35 T95 45" stroke="#2E7D32" strokeWidth="2" fill="none" opacity="0.3" />
                                    <path d="M5 75 Q30 50 50 55 T80 40 T100 50" stroke="#1565C0" strokeWidth="2" fill="none" opacity="0.3" />
                                    <circle cx="50" cy="35" r="8" fill="#2E7D32" />
                                    <path d="M50 27 L50 20" stroke="#2E7D32" strokeWidth="2" />
                                    <circle cx="50" cy="35" r="4" fill="white" />
                                </svg>
                                <span>Sirmaur, Himachal Pradesh</span>
                            </div>
                        </div>

                        <div className="contact__hours">
                            <h4>Business Hours</h4>
                            <div className="contact__hours-grid">
                                <span>Monday - Saturday</span>
                                <span>9:00 AM - 6:00 PM</span>
                                <span>Sunday</span>
                                <span>Closed</span>
                            </div>
                        </div>
                    </div>

                    <form className="contact__form" onSubmit={handleSubmit}>
                        {isSubmitted && (
                            <div className="contact__success">
                                <span>✅</span>
                                <div>
                                    <strong>Redirecting to WhatsApp!</strong>
                                    <p>Your query has been sent via WhatsApp. We&apos;ll respond shortly.</p>
                                </div>
                            </div>
                        )}

                        <div className="contact__form-group">
                            <label htmlFor="name">Full Name *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        <div className="contact__form-row">
                            <div className="contact__form-group">
                                <label htmlFor="phone">Phone Number *</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+91 9816997333"
                                    required
                                />
                            </div>
                            <div className="contact__form-group">
                                <label htmlFor="village">Village/Area</label>
                                <input
                                    type="text"
                                    id="village"
                                    name="village"
                                    value={formData.village}
                                    onChange={handleChange}
                                    placeholder="Your village"
                                />
                            </div>
                        </div>

                        <div className="contact__form-group">
                            <label htmlFor="requirement">Requirement *</label>
                            <select
                                id="requirement"
                                name="requirement"
                                value={formData.requirement}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select your requirement</option>
                                {requirements.map((req, index) => (
                                    <option key={index} value={req}>{req}</option>
                                ))}
                            </select>
                        </div>

                        <div className="contact__form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your requirements, farm size, crops, etc."
                                rows="4"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg contact__submit">
                            <span>Send Message</span>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
