# 🚗 Car Rental Pro

A full-stack car rental application built with Django REST Framework and React. This platform allows users to browse, book, and manage car rentals with a modern, responsive interface.

![Python](https://img.shields.io/badge/Python-3.13-blue)
![Django](https://img.shields.io/badge/Django-4.1.13-green)
![React](https://img.shields.io/badge/React-19.2.0-61dafb)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248)

## ✨ Features

### For Customers

- 🔐 User authentication (Register, Login, JWT-based)
- 🚙 Browse available cars with filters
- 📅 Book cars for specific dates
- 💳 Secure payment processing
- ⭐ Review and rate cars
- 👤 Profile management

### For Vendors

- 📝 List and manage cars
- 📊 View bookings and earnings
- 💬 Respond to customer reviews
- 🔧 Update car availability and status

### Admin Features

- 👥 User management
- 🚗 Car approval system
- 💰 Payment tracking
- 📈 Analytics dashboard

## 🛠️ Tech Stack

### Backend

- **Framework:** Django 4.1.13 + Django REST Framework
- **Database:** MongoDB Atlas (via Djongo)
- **Authentication:** JWT (djangorestframework-simplejwt)
- **Image Handling:** Pillow
- **CORS:** django-cors-headers

### Frontend

- **Framework:** React 19.2.0 + Vite
- **Routing:** React Router DOM 7.9.6
- **Styling:** Tailwind CSS 4.1.17
- **Animations:** Framer Motion 12.23.25
- **Forms:** React Hook Form + Yup validation
- **HTTP Client:** Axios
- **Icons:** Lucide React
- **Notifications:** React Toastify

## 📁 Project Structure

```
Car-rental-pro/
├── car-rental-backend/          # Django backend
│   ├── car_rental_backend/      # Main project settings
│   ├── users/                   # User authentication & profiles
│   ├── cars/                    # Car listings & management
│   ├── bookings/                # Booking & review system
│   ├── payments/                # Payment processing
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
│
└── car-rental-frontend/         # React frontend
    ├── src/
    │   ├── components/          # Reusable components
    │   ├── pages/               # Page components
    │   ├── services/            # API services
    │   ├── hooks/               # Custom React hooks
    │   ├── context/             # Context providers
    │   └── utils/               # Utility functions
    ├── package.json
    └── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Python 3.13+
- Node.js 18+
- MongoDB Atlas account
- Git

### Backend Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/abhayrs/Car-rental-pro.git
   cd Car-rental-pro/car-rental-backend
   ```

2. **Create virtual environment**

   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your configuration:

   ```env
   MONGODB_NAME=car_rental_db
   MONGODB_HOST=your_mongodb_connection_string
   SECRET_KEY=your_secret_key
   DEBUG=True
   ALLOWED_HOSTS=localhost,127.0.0.1
   CORS_ALLOWED_ORIGINS=http://localhost:5173
   ```

5. **Run migrations**

   ```bash
   python manage.py migrate
   ```

6. **Create superuser (optional)**

   ```bash
   python manage.py createsuperuser
   ```

7. **Start development server**

   ```bash
   python manage.py runserver
   ```

   Backend will be available at `http://127.0.0.1:8000/`

### Frontend Setup

1. **Navigate to frontend directory**

   ```bash
   cd ../car-rental-frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create `.env` file:

   ```env
   VITE_API_URL=http://127.0.0.1:8000/api
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

   Frontend will be available at `http://localhost:5173/`

## 🌐 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/token/refresh` - Refresh JWT token
- `GET /api/users/me` - Get current user profile

### Cars

- `GET /api/cars/` - List all cars
- `POST /api/cars/` - Create new car (vendor only)
- `GET /api/cars/{id}/` - Get car details
- `PUT /api/cars/{id}/` - Update car (vendor only)
- `DELETE /api/cars/{id}/` - Delete car (vendor only)

### Bookings

- `GET /api/bookings/` - List user bookings
- `POST /api/bookings/` - Create new booking
- `GET /api/bookings/{id}/` - Get booking details
- `PATCH /api/bookings/{id}/` - Update booking status

### Reviews

- `GET /api/reviews/` - List reviews
- `POST /api/reviews/` - Create review
- `GET /api/reviews/{id}/` - Get review details

## 🔧 Environment Variables

### Backend (.env)

| Variable               | Description               | Example                 |
| ---------------------- | ------------------------- | ----------------------- |
| `MONGODB_NAME`         | MongoDB database name     | `car_rental_db`         |
| `MONGODB_HOST`         | MongoDB connection string | `mongodb+srv://...`     |
| `SECRET_KEY`           | Django secret key         | `your-secret-key`       |
| `DEBUG`                | Debug mode                | `True` or `False`       |
| `ALLOWED_HOSTS`        | Allowed hosts             | `localhost,127.0.0.1`   |
| `CORS_ALLOWED_ORIGINS` | CORS origins              | `http://localhost:5173` |

### Frontend (.env)

| Variable       | Description     | Example                     |
| -------------- | --------------- | --------------------------- |
| `VITE_API_URL` | Backend API URL | `http://127.0.0.1:8000/api` |

## 📦 Deployment

### Backend (Render)

1. **Root Directory:** `car-rental-backend`
2. **Build Command:**
   ```bash
   pip install -r requirements.txt && python manage.py migrate && python manage.py collectstatic --noinput
   ```
3. **Start Command:**
   ```bash
   gunicorn car_rental_backend.wsgi:application
   ```
4. **Environment Variables:** Add all variables from `.env.example`

### Frontend (Vercel/Netlify)

1. **Build Command:** `npm run build`
2. **Output Directory:** `dist`
3. **Environment Variables:** Add `VITE_API_URL` with your deployed backend URL

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👤 Author

**Abhay Ranjan Singh**

- GitHub: [@abhayrs](https://github.com/abhayrs)
- Repository: [Car-rental-pro](https://github.com/abhayrs/Car-rental-pro)

## 🙏 Acknowledgments

- Django REST Framework documentation
- React documentation
- MongoDB Atlas
- Tailwind CSS
- All open-source contributors

---

**Note:** Make sure to update the `.env` files with your actual credentials before running the application. Never commit sensitive information to version control.
