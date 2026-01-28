import { useState, useEffect } from 'react';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await getProducts();
            setProducts(response.data || []);
            setError(null);
        } catch (err) {
            setError('Failed to load products. Please try again later.');
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    };

    // Get unique categories
    const categories = ['all', ...new Set(products.map(p => p.category))];

    // Filter products
    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    if (loading) {
        return (
            <div className="products-page">
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Loading amazing products...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="products-page">
                <div className="error-container">
                    <div className="error-icon">⚠️</div>
                    <h2>Oops! Something went wrong</h2>
                    <p>{error}</p>
                    <button className="btn btn-primary" onClick={fetchProducts}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="products-page">
            {/* Hero Section */}
            <section className="products-hero">
                <div className="container">
                    <div className="products-hero-content fade-in">
                        <h1>Our <span className="text-gradient">Products</span></h1>
                        <p>Discover our curated selection of premium technology products</p>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="products-section section">
                <div className="container-wide">
                    {/* Filter Buttons */}
                    <div className="filter-container">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`filter-btn ${filter === category ? 'active' : ''}`}
                                onClick={() => setFilter(category)}
                            >
                                {category === 'all' ? 'All Products' : category}
                            </button>
                        ))}
                    </div>

                    {/* Product Count */}
                    <div className="product-count">
                        Showing <span className="count-highlight">{filteredProducts.length}</span> products
                    </div>

                    {/* Products Grid */}
                    {filteredProducts.length > 0 ? (
                        <div className="products-grid">
                            {filteredProducts.map((product, index) => (
                                <div
                                    key={product._id}
                                    className="product-item fade-in"
                                    style={{ animationDelay: `${index * 0.05}s` }}
                                >
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-products">
                            <div className="no-products-icon">📦</div>
                            <h3>No products found</h3>
                            <p>Try selecting a different category</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Products;
