# Food Delivery MERN Stack Application

A comprehensive food delivery application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) similar to Swiggy, featuring separate frontend, backend, and admin dashboard.

## Features

### Frontend (Customer App)
- User authentication (login/register)
- Browse restaurants and food items
- Category-wise food filtering
- Shopping cart functionality
- Order placement with multiple payment options
- Order tracking
- User profile management
- Responsive design

### Backend (API Server)
- RESTful API architecture
- JWT authentication
- File upload handling
- Order management
- Payment integration (Stripe)
- Email notifications
- Database operations with MongoDB

### Admin Dashboard
- Restaurant management
- Food item management
- Order management and status updates
- Analytics dashboard
- User management
- Real-time order tracking

## Tech Stack

- **Frontend**: React.js, React Router, Axios, CSS3
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Payment**: Stripe Integration
- **File Upload**: Multer
- **Email**: Nodemailer

## Project Structure

\`\`\`
food-delivery-mern/
├── backend/           # Node.js API server
├── frontend/          # React customer app
├── admin/            # React admin dashboard
└── package.json      # Root package.json for scripts
\`\`\`

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd food-delivery-mern
\`\`\`

### 2. Install dependencies for all projects
\`\`\`bash
npm run install-all
\`\`\`

### 3. Environment Setup
Create a `.env` file in the backend directory:
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/food-delivery-mern
JWT_SECRET=random#secret
STRIPE_SECRET_KEY=sk_test_51JhWAiRXoTvIuM91beRv8XldfL3GGKyuLhzabkSwNeIXryY51G9UKnwNUFcotg0N6k4UAGhiprjJd4XhAF85JCN4004TC42zkl
PORT=4000
\`\`\`

### 4. Start all services
\`\`\`bash
npm run dev
\`\`\`

This will start:
- Backend server on http://localhost:4000
- Frontend app on http://localhost:3000
- Admin dashboard on http://localhost:3001

## API Endpoints

### Authentication
- `POST /api/user/register` - User registration
- `POST /api/user/login` - User login
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

### Food Items
- `GET /api/food/list` - Get all food items
- `POST /api/food/add` - Add new food item (Admin)
- `POST /api/food/remove` - Remove food item (Admin)
- `GET /api/food/category/:category` - Get food by category
- `GET /api/food/search` - Search food items

### Restaurants
- `GET /api/restaurant/list` - Get all restaurants
- `POST /api/restaurant/add` - Add new restaurant (Admin)
- `POST /api/restaurant/remove` - Remove restaurant (Admin)
- `GET /api/restaurant/:id` - Get restaurant details

### Cart
- `POST /api/cart/add` - Add item to cart
- `POST /api/cart/remove` - Remove item from cart
- `POST /api/cart/get` - Get cart items

### Orders
- `POST /api/order/place` - Place new order
- `POST /api/order/verify` - Verify payment
- `POST /api/order/userorders` - Get user orders
- `GET /api/order/list` - Get all orders (Admin)
- `POST /api/order/status` - Update order status (Admin)

## Database Schema

### User Model
\`\`\`javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  addresses: Array,
  cartData: Object,
  orders: Array,
  favorites: Array
}
\`\`\`

### Food Model
\`\`\`javascript
{
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String,
  restaurant: ObjectId,
  rating: Number,
  reviews: Number,
  isVeg: Boolean,
  preparationTime: Number,
  available: Boolean
}
\`\`\`

### Restaurant Model
\`\`\`javascript
{
  name: String,
  description: String,
  image: String,
  cuisine: Array,
  rating: Number,
  reviews: Number,
  deliveryTime: String,
  deliveryFee: Number,
  minimumOrder: Number,
  address: Object,
  phone: String,
  email: String,
  isOpen: Boolean,
  openingHours: Object,
  menu: Array
}
\`\`\`

### Order Model
\`\`\`javascript
{
  userId: String,
  items: Array,
  amount: Number,
  address: Object,
  status: String,
  date: Date,
  payment: Boolean,
  paymentMethod: String,
  restaurant: ObjectId,
  deliveryTime: Number,
  orderNumber: String,
  specialInstructions: String
}
\`\`\`

## Features Implementation

### Authentication
- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes middleware
- Persistent login state

### Payment Integration
- Stripe payment gateway
- Cash on delivery option
- Order verification system
- Payment status tracking

### File Upload
- Multer middleware for image uploads
- Image storage in uploads directory
- File validation and error handling

### Real-time Features
- Order status updates
- Live order tracking
- Admin dashboard analytics

## Deployment

### Backend Deployment
1. Set up MongoDB Atlas or use a cloud MongoDB service
2. Update environment variables for production
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment
1. Build the React apps: `npm run build`
2. Deploy to platforms like Vercel, Netlify, or AWS S3
3. Update API URLs for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support and queries, please open an issue in the repository or contact the development team.
