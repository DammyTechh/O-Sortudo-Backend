# O Sortudo - Raffle and Gaming Platform Backend

A robust, secure backend for a raffle and gaming platform built with Node.js, Express, Sequelize, and PostgreSQL.

## 🚀 Features

- **Secure Authentication**: JWT-based auth with email/password, Google, and Apple login
- **Email Verification**: Automated email verification and password reset
- **Role-Based Access Control**: User, Admin, and Moderator roles
- **Raffle Management**: Complete CRUD operations for raffles
- **Transaction System**: Secure payment and transaction handling
- **Gaming Support**: Framework for various gaming features
- **Admin Dashboard**: Comprehensive admin panel with analytics
- **Security First**: Rate limiting, input validation, and data sanitization
- **Database Migrations**: Automated database schema management
- **Docker Support**: Containerized deployment
- **CI/CD Pipeline**: Automated testing and deployment

## 🛠 Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: PostgreSQL with Sequelize ORM
- **Authentication**: JWT with refresh tokens
- **Email**: Nodemailer with SMTP
- **Security**: Helmet, bcryptjs, express-rate-limit
- **Validation**: express-validator
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions

## 📁 Project Structure

```
src/
├── config/          # Configuration files
├── controllers/     # Request handlers
├── middleware/      # Custom middleware
├── models/         # Database models
├── routes/         # API routes
├── services/       # Business logic
└── app.js         # Application entry point

migrations/         # Database migrations
seeders/           # Database seeders
```

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd o-sortudo-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up the database**
   ```bash
   # Run migrations
   npm run migrate
   
   # Seed sample data
   npm run seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | - |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_REFRESH_SECRET` | Refresh token secret | - |
| `EMAIL_HOST` | SMTP server host | smtp.ethereal.email |
| `EMAIL_PORT` | SMTP server port | 587 |
| `EMAIL_USER` | SMTP username | - |
| `EMAIL_PASS` | SMTP password | - |
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment | development |

## 📊 Database Schema

### Users
- User authentication and profile management
- Role-based access control
- Email verification and password reset

### Raffles
- Raffle creation and management
- Ticket sales tracking
- Winner selection system

### Transactions
- Payment processing
- Transaction history
- Refund management

### Games
- Gaming activity tracking
- Bet and win amount records
- Game state management

## 🔐 Security Features

- **Password Hashing**: bcryptjs with configurable salt rounds
- **JWT Tokens**: Access and refresh token system
- **Rate Limiting**: Protection against brute force attacks
- **Input Validation**: Comprehensive request validation
- **SQL Injection Prevention**: Sequelize ORM protection
- **XSS Protection**: Helmet.js security headers
- **CORS Configuration**: Configurable cross-origin settings

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/verify-email` - Email verification
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset
- `POST /api/auth/refresh-token` - Token refresh
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Raffles
- `GET /api/raffles` - List all raffles
- `GET /api/raffles/:id` - Get raffle details
- `POST /api/raffles` - Create raffle (Admin/Moderator)
- `PUT /api/raffles/:id` - Update raffle
- `DELETE /api/raffles/:id` - Delete raffle

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/users` - Manage users
- `PUT /api/admin/users/:id` - Update user status
- `GET /api/admin/transactions` - View transactions

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 🐳 Docker Deployment

1. **Using Docker Compose** (Recommended)
   ```bash
   docker-compose up -d
   ```

2. **Manual Docker Build**
   ```bash
   docker build -t o-sortudo-backend .
   docker run -p 3000:3000 --env-file .env o-sortudo-backend
   ```

## 📈 Database Management

### Run Migrations
```bash
npm run migrate
```

### Rollback Migration
```bash
npm run migrate:undo
```

### Seed Database
```bash
npm run seed
```

### Reset Database
```bash
npm run seed:undo
npm run migrate:undo
npm run db:setup
```

## 🔄 CI/CD Pipeline

The project includes a comprehensive CI/CD pipeline with:
- Automated testing on multiple Node.js versions
- Security vulnerability scanning
- Docker image building
- Automated deployment to staging/production

## 📝 Default Admin Account

After running seeders, use these credentials:
- **Email**: admin@osortudo.com
- **Password**: Admin123!@#

⚠️ **Important**: Change the default admin password in production!

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Run the test suite
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

---

**Happy Coding! 🎰🎮**