import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
    const stats = [
        { icon: '🎯', label: 'Premium Products', value: '50+', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
        { icon: '⭐', label: 'Happy Customers', value: '10K+', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
        { icon: '🚀', label: 'Fast Delivery', value: '24h', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
        { icon: '💎', label: 'Quality Guarantee', value: '100%', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }
    ];

    return (
        <div className="dashboard">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content fade-in">
                        <h1 className="hero-title">
                            Welcome to the Future of
                            <span className="text-gradient"> Shopping</span>
                        </h1>
                        <p className="hero-description">
                            Discover cutting-edge technology products that elevate your lifestyle.
                            Premium quality, exceptional service, and innovation at your fingertips.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/products" className="btn btn-primary">
                                Explore Products
                            </Link>
                            <Link to="/about" className="btn btn-secondary">
                                Learn More
                            </Link>
                        </div>
                    </div>

                    <div className="hero-visual slide-in-up">
                        <div className="floating-card card-1">
                            <span className="card-icon">🎧</span>
                            <span className="card-text">Premium Audio</span>
                        </div>
                        <div className="floating-card card-2">
                            <span className="card-icon">📱</span>
                            <span className="card-text">Smart Devices</span>
                        </div>
                        <div className="floating-card card-3">
                            <span className="card-icon">💻</span>
                            <span className="card-text">Computing</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="stat-card glass-card scale-in"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div
                                    className="stat-icon"
                                    style={{ background: stat.gradient }}
                                >
                                    {stat.icon}
                                </div>
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section section">
                <div className="container">
                    <h2 className="section-title">Why Choose Us</h2>

                    <div className="features-grid">
                        <div className="feature-item glass-card fade-in">
                            <div className="feature-icon">🛡️</div>
                            <h3>Secure Shopping</h3>
                            <p>Your data is protected with industry-leading security measures. Shop with confidence.</p>
                        </div>

                        <div className="feature-item glass-card fade-in" style={{ animationDelay: '0.1s' }}>
                            <div className="feature-icon">⚡</div>
                            <h3>Lightning Fast</h3>
                            <p>Experience blazing-fast performance and quick delivery to your doorstep.</p>
                        </div>

                        <div className="feature-item glass-card fade-in" style={{ animationDelay: '0.2s' }}>
                            <div className="feature-icon">🎁</div>
                            <h3>Best Deals</h3>
                            <p>Get exclusive offers and unbeatable prices on premium products.</p>
                        </div>

                        <div className="feature-item glass-card fade-in" style={{ animationDelay: '0.3s' }}>
                            <div className="feature-icon">💬</div>
                            <h3>24/7 Support</h3>
                            <p>Our dedicated team is always here to help you with any questions.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content glass-card">
                        <h2>Ready to Start Shopping?</h2>
                        <p>Explore our collection of premium products and find your perfect match.</p>
                        <Link to="/products" className="btn btn-primary">
                            Browse Products
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
