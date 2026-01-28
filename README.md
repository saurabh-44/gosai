# 🚀 TechStore - MERN Product Showcase Application

A modern, full-stack e-commerce showcase application built with the MERN stack (MongoDB, Express, React, Node.js). Features a beautiful dark-themed UI with glassmorphism effects, product catalog, and contact form with email notifications.

## ✨ Features

- **🎨 Beautiful Modern UI** - Dark theme with glassmorphism, gradients, and smooth animations
- **📱 Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- **🛍️ Product Showcase** - Display products with images, descriptions, pricing, and filtering
- **📧 Contact Form** - Validated contact form with email notifications to admin
- **⚡ Fast Performance** - Built with Vite for lightning-fast development and production builds
- **🔒 Form Validation** - Client and server-side validation for data integrity
- **🎯 SEO Friendly** - Proper meta tags and semantic HTML structure

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** - Choose one:
  - MongoDB Atlas (Cloud - Free tier) - [Sign up](https://www.mongodb.com/cloud/atlas)
  - MongoDB Local Installation - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

## 🛠️ Installation & Setup

### 1. Clone or Navigate to Project Directory

```bash
cd C:\Users\USER\Desktop\Machine
```

### 2. Backend Setup

#### Install Dependencies

```bash
cd backend
npm install
```

#### Configure Environment Variables

Edit the `.env` file in the `backend` directory:

```env
# Server Port
PORT=5000

# MongoDB Connection
# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/product-showcase

# For MongoDB Atlas (recommended):
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/product-showcase

# Email Configuration (Choose your provider)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
ADMIN_EMAIL=admin@example.com

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

#### Email Configuration Guide

**For Gmail:**
1. Enable 2-Factor Authentication on your Google Account
2. Generate an App Password:
   - Go to [Google Account Settings](https://myaccount.google.com/)
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
3. Use the generated password in `EMAIL_PASSWORD`

**For SendGrid (Alternative):**
```env
EMAIL_SERVICE=SendGrid
EMAIL_USER=apikey
EMAIL_PASSWORD=your-sendgrid-api-key
```

#### Seed the Database

```bash
node seedDatabase.js
```

This will populate your database with 8 sample products.

#### Start the Backend Server

```bash
npm run dev
```

The backend API will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
cd frontend
```

The frontend is already installed. Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## 🌐 Access the Application

Once both servers are running:

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **API Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

## 📁 Project Structure

```
Machine/
├── backend/                 # Express Backend
│   ├── config/
│   │   └── database.js     # MongoDB connection
│   ├── controllers/
│   │   ├── productController.js
│   │   └── contactController.js
│   ├── models/
│   │   ├── Product.js      # Product schema
│   │   └── Contact.js      # Contact schema
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── contactRoutes.js
│   ├── utils/
│   │   └── emailService.js # Email functionality
│   ├── .env                # Environment variables
│   ├── server.js           # Express app entry point
│   ├── seedDatabase.js     # Database seeder
│   └── package.json
│
└── frontend/               # React Frontend
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Navbar.css
    │   │   ├── ProductCard.jsx
    │   │   └── ProductCard.css
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Dashboard.css
    │   │   ├── AboutUs.jsx
    │   │   ├── AboutUs.css
    │   │   ├── Products.jsx
    │   │   ├── Products.css
    │   │   ├── ContactUs.jsx
    │   │   └── ContactUs.css
    │   ├── services/
    │   │   └── api.js      # API service layer
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css       # Design system
    └── package.json
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product by ID

### Contact
- `POST /api/contact` - Submit contact form

### System
- `GET /api/health` - Health check endpoint

## 🎨 Design System

The application uses a modern design system with:

- **Color Palette**: Purple/blue gradients with cyan accents
- **Typography**: Inter (body) and Outfit (headings) from Google Fonts
- **Effects**: Glassmorphism, smooth animations, hover effects
- **Layout**: CSS Grid and Flexbox for responsive design
- **Theme**: Dark mode with vibrant accents

## 🧪 Testing the Application

### Test Products Display
1. Navigate to Products page
2. Verify all 8 products are displayed
3. Test category filtering
4. Check responsive design on different screen sizes

### Test Contact Form
1. Navigate to Contact Us page
2. Fill in all required fields
3. Submit the form
4. Check admin email for notification
5. Verify success message appears

### Test Email Notifications
After submitting the contact form, check the admin email inbox for a beautifully formatted HTML email containing:
- Customer name
- Email address
- Mobile number
- Message
- Submission timestamp

## 🚀 Production Deployment

### Build Frontend for Production

```bash
cd frontend
npm run build
```

The production build will be in the `frontend/dist` directory.

### Environment Variables for Production

Update `.env` file with production values:
- Use MongoDB Atlas connection string
- Update `FRONTEND_URL` to your production domain
- Ensure email credentials are correct

## 🛡️ Security Notes

- Never commit `.env` file to version control
- Use app-specific passwords for email services
- Keep MongoDB connection strings secure
- Use HTTPS in production
- Implement rate limiting for API endpoints in production

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running (if using local)
- Check connection string format
- Verify network access in MongoDB Atlas

### Email Not Sending
- Verify email credentials in `.env`
- Check spam folder
- Ensure app password is correct (for Gmail)
- Check email service provider settings

### Port Already in Use
```bash
# Kill process on port 5000
npx kill-port 5000

# Or use a different port in .env
PORT=5001
```

## 📝 Available Scripts

### Backend
```bash
npm start       # Start production server
npm run dev     # Start development server with nodemon
```

### Frontend
```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run preview # Preview production build
```

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Support

For issues or questions:
- Check the troubleshooting section
- Review the code comments
- Contact the development team

---

**Built with ❤️ using the MERN Stack**
