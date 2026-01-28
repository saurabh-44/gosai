import { useState } from 'react';
import { submitContactForm } from '../services/api';
import './ContactUs.css';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [apiError, setApiError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        // Mobile validation
        if (!formData.mobile.trim()) {
            newErrors.mobile = 'Mobile number is required';
        } else if (!/^[0-9]{10,15}$/.test(formData.mobile.replace(/\s/g, ''))) {
            newErrors.mobile = 'Please enter a valid mobile number (10-15 digits)';
        }

        // Message validation
        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate form
        const formErrors = validateForm();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        setLoading(true);
        setApiError('');
        setSuccess(false);

        try {
            await submitContactForm(formData);
            setSuccess(true);
            setFormData({
                name: '',
                email: '',
                mobile: '',
                message: ''
            });
            setErrors({});
        } catch (err) {
            setApiError(
                err.response?.data?.message ||
                'Failed to submit form. Please try again later.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="container">
                    <div className="contact-hero-content fade-in">
                        <h1>Get in <span className="text-gradient">Touch</span></h1>
                        <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="contact-section section">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Info */}
                        <div className="contact-info">
                            <div className="info-card glass-card scale-in">
                                <div className="info-icon">📧</div>
                                <h3>Email Us</h3>
                                <p>support@techstore.com</p>
                            </div>

                            <div className="info-card glass-card scale-in" style={{ animationDelay: '0.1s' }}>
                                <div className="info-icon">📱</div>
                                <h3>Call Us</h3>
                                <p>+1 (555) 123-4567</p>
                            </div>

                            <div className="info-card glass-card scale-in" style={{ animationDelay: '0.2s' }}>
                                <div className="info-icon">📍</div>
                                <h3>Visit Us</h3>
                                <p>123 Tech Street<br />San Francisco, CA 94102</p>
                            </div>

                            <div className="info-card glass-card scale-in" style={{ animationDelay: '0.3s' }}>
                                <div className="info-icon">🕒</div>
                                <h3>Business Hours</h3>
                                <p>Mon - Fri: 9AM - 6PM<br />Sat - Sun: 10AM - 4PM</p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-wrapper glass-card slide-in-up">
                            <h2>Send us a Message</h2>
                            <p className="form-description">Fill out the form below and we'll get back to you shortly.</p>

                            {success && (
                                <div className="success-message">
                                    <div className="success-icon">✅</div>
                                    <p><strong>Thank you for contacting us!</strong></p>
                                    <p>We've received your message and will respond soon.</p>
                                </div>
                            )}

                            {apiError && (
                                <div className="api-error-message">
                                    <div className="error-icon">⚠️</div>
                                    <p>{apiError}</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="input-group">
                                    <label htmlFor="name">Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className={errors.name ? 'input-error' : ''}
                                        placeholder="John Doe"
                                    />
                                    {errors.name && <span className="error-message">{errors.name}</span>}
                                </div>

                                <div className="input-group">
                                    <label htmlFor="email">Email *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={errors.email ? 'input-error' : ''}
                                        placeholder="john@example.com"
                                    />
                                    {errors.email && <span className="error-message">{errors.email}</span>}
                                </div>

                                <div className="input-group">
                                    <label htmlFor="mobile">Mobile Number *</label>
                                    <input
                                        type="tel"
                                        id="mobile"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        className={errors.mobile ? 'input-error' : ''}
                                        placeholder="1234567890"
                                    />
                                    {errors.mobile && <span className="error-message">{errors.mobile}</span>}
                                </div>

                                <div className="input-group">
                                    <label htmlFor="message">Message *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        className={errors.message ? 'input-error' : ''}
                                        placeholder="Tell us how we can help you..."
                                        rows="5"
                                    ></textarea>
                                    {errors.message && <span className="error-message">{errors.message}</span>}
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary submit-btn"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></span>
                                            <span style={{ marginLeft: '10px' }}>Sending...</span>
                                        </>
                                    ) : (
                                        'Send Message'
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ContactUs;
