import './ProductCard.css';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card glass-card">
            <div className="product-image-wrapper">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                />
                {product.inStock ? (
                    <span className="stock-badge in-stock">In Stock</span>
                ) : (
                    <span className="stock-badge out-of-stock">Out of Stock</span>
                )}
            </div>

            <div className="product-content">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                {product.features && product.features.length > 0 && (
                    <div className="product-features">
                        {product.features.slice(0, 3).map((feature, index) => (
                            <span key={index} className="feature-tag">
                                ✓ {feature}
                            </span>
                        ))}
                    </div>
                )}

                <div className="product-footer">
                    <div className="product-price">
                        <span className="price-label">Price</span>
                        <span className="price-value">${product.price}</span>
                    </div>
                    <button className="btn btn-primary">View Details</button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
