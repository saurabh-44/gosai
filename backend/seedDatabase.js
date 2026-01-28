import Product from './models/Product.js';
import connectDB from './config/database.js';
import dotenv from 'dotenv';

dotenv.config();

const products = [
    {
        name: 'Premium Wireless Headphones',
        description: 'Experience crystal-clear audio with our flagship wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort padding. Perfect for music lovers and professionals alike.',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop',
        category: 'Audio',
        features: ['Active Noise Cancellation', '30-Hour Battery', 'Premium Comfort', 'Bluetooth 5.0'],
        inStock: true
    },
    {
        name: 'Smart Watch Pro',
        description: 'Stay connected and track your fitness goals with our advanced smartwatch. Features include heart rate monitoring, GPS tracking, water resistance, and seamless smartphone integration.',
        price: 399.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop',
        category: 'Wearables',
        features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant', 'Long Battery Life'],
        inStock: true
    },
    {
        name: 'Ultra HD 4K Camera',
        description: 'Capture stunning photos and videos with our professional-grade 4K camera. Equipped with advanced image stabilization, multiple shooting modes, and intuitive controls for both beginners and professionals.',
        price: 1299.99,
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&h=600&fit=crop',
        category: 'Photography',
        features: ['4K Video', 'Image Stabilization', 'Professional Lens', 'WiFi Connectivity'],
        inStock: true
    },
    {
        name: 'Gaming Laptop Elite',
        description: 'Dominate the competition with this high-performance gaming laptop. Powered by the latest processor and graphics card, featuring a 144Hz display and advanced cooling system for intense gaming sessions.',
        price: 1899.99,
        image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop',
        category: 'Computers',
        features: ['RTX Graphics', '144Hz Display', 'Advanced Cooling', '16GB RAM'],
        inStock: true
    },
    {
        name: 'Portable Bluetooth Speaker',
        description: 'Take your music anywhere with this powerful portable speaker. Featuring 360-degree sound, waterproof design, and 20-hour battery life. Perfect for outdoor adventures and gatherings.',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop',
        category: 'Audio',
        features: ['360° Sound', 'Waterproof', '20-Hour Battery', 'Compact Design'],
        inStock: true
    },
    {
        name: 'Wireless Charging Pad',
        description: 'Charge your devices effortlessly with our sleek wireless charging pad. Compatible with all Qi-enabled devices, featuring fast charging technology and elegant design that complements any desk or nightstand.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1591290619762-d4e3c7d6b28f?w=800&h=600&fit=crop',
        category: 'Accessories',
        features: ['Fast Charging', 'Universal Compatibility', 'Sleek Design', 'LED Indicator'],
        inStock: true
    },
    {
        name: 'Smart Home Hub',
        description: 'Control your entire smart home ecosystem from one central hub. Compatible with all major smart home platforms, featuring voice control, automation scheduling, and seamless device integration.',
        price: 179.99,
        image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&h=600&fit=crop',
        category: 'Smart Home',
        features: ['Voice Control', 'Multi-Platform Support', 'Automation', 'Easy Setup'],
        inStock: true
    },
    {
        name: 'Mechanical Gaming Keyboard',
        description: 'Elevate your gaming experience with our RGB mechanical keyboard. Featuring customizable lighting, programmable keys, and premium mechanical switches for the ultimate typing and gaming experience.',
        price: 159.99,
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=600&fit=crop',
        category: 'Accessories',
        features: ['RGB Lighting', 'Mechanical Switches', 'Programmable Keys', 'Durable Build'],
        inStock: true
    }
];

const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing products
        await Product.deleteMany({});
        console.log('🗑️  Cleared existing products');

        // Insert new products
        const createdProducts = await Product.insertMany(products);
        console.log(`✅ Successfully seeded ${createdProducts.length} products`);

        console.log('\nProducts added:');
        createdProducts.forEach((product, index) => {
            console.log(`${index + 1}. ${product.name} - $${product.price}`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
