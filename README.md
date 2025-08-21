# Watch Store E-commerce Platform

A full-stack e-commerce platform for selling luxury watches built with Next.js 14, Django 5, and PostgreSQL.

## Features

- **Frontend (Next.js 14)**
  - Responsive product catalog with filtering and search
  - Detailed product pages with image galleries
  - Cash-on-delivery checkout system
  - Admin panel for product and order management

- **Backend (Django 5 + DRF)**
  - RESTful API for products and orders
  - WhatsApp Cloud API integration for notifications
  - PostgreSQL database with optimized queries
  - Django admin interface

- **Additional Features**
  - Docker Compose setup for easy deployment
  - Automatic WhatsApp notifications for new orders
  - Email fallback for notifications
  - Order status tracking and management

## Quick Start

### Prerequisites
- Docker and Docker Compose
- WhatsApp Business Account (for notifications)

### Setup Instructions

1. **Clone and setup environment**
   \`\`\`bash
   git clone <repository-url>
   cd watch-store
   \`\`\`

2. **Configure environment variables**
   
   Create `.env` file in the backend directory:
   \`\`\`env
   WHATSAPP_ACCESS_TOKEN=your_whatsapp_access_token
   WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
   ADMIN_PHONE_NUMBER=+1234567890
   EMAIL_HOST_USER=your_email@gmail.com
   EMAIL_HOST_PASSWORD=your_app_password
   ADMIN_EMAIL=admin@watchstore.com
   \`\`\`

3. **Start the application**
   \`\`\`bash
   docker-compose up --build
   \`\`\`

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api
   - Django Admin: http://localhost:8000/admin
   - Admin Panel: http://localhost:3000/admin

### Default Credentials
- Django Admin: `admin` / `admin123`

## WhatsApp Setup

1. Create a WhatsApp Business Account
2. Get your Access Token and Phone Number ID from Meta Developer Console
3. Add these to your `.env` file
4. Test the integration using the notification endpoints

## API Endpoints

### Products
- `GET /api/products/` - List all products
- `GET /api/products/{id}/` - Get product details
- `POST /api/products/` - Create product (admin)

### Orders
- `POST /api/orders/` - Create new order
- `GET /api/orders/{order_number}/` - Get order details
- `PATCH /api/orders/{order_number}/` - Update order status

### Notifications
- `POST /api/orders/{order_number}/resend-notification/` - Resend WhatsApp notification

## Development

### Backend Development
\`\`\`bash
cd backend
pip install -r requirements.txt
python manage.py runserver
\`\`\`

### Frontend Development
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Production Deployment

1. Update environment variables for production
2. Set `DEBUG=False` in Django settings
3. Configure proper database credentials
4. Set up SSL certificates
5. Use production-ready web server (nginx + gunicorn)

## Architecture

\`\`\`
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Next.js       │    │   Django        │    │   PostgreSQL    │
│   Frontend      │◄──►│   Backend       │◄──►│   Database      │
│   (Port 3000)   │    │   (Port 8000)   │    │   (Port 5432)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                    ┌─────────────────┐
                    │   WhatsApp      │
                    │   Cloud API     │
                    └─────────────────┘
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
