import './AboutUs.css';

const AboutUs = () => {
    return (
        <div className="about-us">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <div className="about-hero-content fade-in">
                        <h1>About <span className="text-gradient">TechStore</span></h1>
                        <p className="hero-subtitle">
                            Pioneering the future of technology retail with innovation, quality, and customer satisfaction at our core.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section section">
                <div className="container">
                    <div className="mission-grid">
                        <div className="mission-content scale-in">
                            <h2>Our Mission</h2>
                            <p>
                                At TechStore, we're on a mission to make cutting-edge technology accessible to everyone.
                                We believe that innovation should enhance lives, and we're committed to bringing you the
                                finest selection of tech products that combine quality, performance, and value.
                            </p>
                            <p>
                                Our team of tech enthusiasts carefully curates every product in our catalog, ensuring
                                that you get nothing but the best. From the latest gadgets to timeless classics, we're
                                your trusted partner in the world of technology.
                            </p>
                        </div>

                        <div className="mission-visual slide-in-up">
                            <div className="visual-card">
                                <div className="icon-wrapper">
                                    <span className="mission-icon">🎯</span>
                                </div>
                                <h3>Innovation First</h3>
                                <p>Staying ahead with the latest tech trends</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section section">
                <div className="container">
                    <h2 className="section-title">Our Core Values</h2>

                    <div className="values-grid">
                        <div className="value-card glass-card fade-in">
                            <div className="value-icon">💎</div>
                            <h3>Quality</h3>
                            <p>
                                We never compromise on quality. Every product goes through rigorous testing
                                to ensure it meets our high standards.
                            </p>
                        </div>

                        <div className="value-card glass-card fade-in" style={{ animationDelay: '0.1s' }}>
                            <div className="value-icon">🤝</div>
                            <h3>Trust</h3>
                            <p>
                                Building lasting relationships with our customers through transparency,
                                honesty, and reliable service.
                            </p>
                        </div>

                        <div className="value-card glass-card fade-in" style={{ animationDelay: '0.2s' }}>
                            <div className="value-icon">🚀</div>
                            <h3>Innovation</h3>
                            <p>
                                Constantly evolving and adapting to bring you the most innovative
                                products and shopping experiences.
                            </p>
                        </div>

                        <div className="value-card glass-card fade-in" style={{ animationDelay: '0.3s' }}>
                            <div className="value-icon">⭐</div>
                            <h3>Excellence</h3>
                            <p>
                                Striving for excellence in everything we do, from product selection
                                to customer service and beyond.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="about-stats-section">
                <div className="container">
                    <div className="about-stats-grid">
                        <div className="about-stat-item glass-card">
                            <div className="about-stat-number">5+</div>
                            <div className="about-stat-label">Years of Experience</div>
                        </div>

                        <div className="about-stat-item glass-card">
                            <div className="about-stat-number">10K+</div>
                            <div className="about-stat-label">Happy Customers</div>
                        </div>

                        <div className="about-stat-item glass-card">
                            <div className="about-stat-number">50+</div>
                            <div className="about-stat-label">Premium Products</div>
                        </div>

                        <div className="about-stat-item glass-card">
                            <div className="about-stat-number">99%</div>
                            <div className="about-stat-label">Satisfaction Rate</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section section">
                <div className="container">
                    <h2 className="section-title">Meet Our Team</h2>
                    <p className="team-intro">
                        Our passionate team of experts is dedicated to bringing you the best technology shopping experience.
                    </p>

                    <div className="team-grid">
                        <div className="team-member glass-card scale-in">
                            <div className="member-avatar">👨‍💼</div>
                            <h3>John Smith</h3>
                            <p className="member-role">CEO & Founder</p>
                            <p className="member-bio">
                                Tech visionary with 15+ years of experience in the industry.
                            </p>
                        </div>

                        <div className="team-member glass-card scale-in" style={{ animationDelay: '0.1s' }}>
                            <div className="member-avatar">👩‍💻</div>
                            <h3>Sarah Johnson</h3>
                            <p className="member-role">Chief Product Officer</p>
                            <p className="member-bio">
                                Expert in product curation and technology trends.
                            </p>
                        </div>

                        <div className="team-member glass-card scale-in" style={{ animationDelay: '0.2s' }}>
                            <div className="member-avatar">👨‍🔧</div>
                            <h3>Mike Davis</h3>
                            <p className="member-role">Head of Customer Success</p>
                            <p className="member-bio">
                                Passionate about delivering exceptional customer experiences.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
