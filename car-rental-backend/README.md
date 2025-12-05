# Car Rental Application - Backend

## 🚀 Project Setup Complete!

This is the Django backend for the Car Rental Application.

### ✅ What's Been Set Up

#### 1. **Django Project Structure**

- Django 5.2.9 with Python 3.13
- Django REST Framework for API
- JWT Authentication (Simple JWT)
- CORS Headers for frontend communication
- Django Filter for advanced filtering

#### 2. **Database Models Created**

All 9 core models have been created and migrated:

**Users App:**

- `User` - Custom user model with roles (customer, vendor, admin)
- `Vendor` - Vendor profile for car rental businesses

**Cars App:**

- `Location` - Cities/locations where cars are available
- `Car` - Car inventory with specs, pricing, and features
- `CarImage` - Multiple images per car

**Bookings App:**

- `Booking` - Car rental bookings with auto-generated booking numbers
- `Review` - Customer reviews and ratings

**Payments App:**

- `Payment` - Payment transactions with Stripe integration
- `Coupon` - Discount coupons

#### 3. **Admin Interface**

All models registered in Django admin with custom configurations for easy management.

#### 4. **API Configuration**

- REST Framework configured with JWT authentication
- Pagination set to 12 items per page
- Filtering, searching, and ordering enabled
- CORS configured for React frontend (localhost:5173)

### 📁 Project Structure

```
car-rental-backend/
├── car_rental_backend/     # Main project settings
│   ├── settings.py         # Configured with REST framework, JWT, CORS
│   ├── urls.py
│   └── wsgi.py
├── users/                  # User and Vendor models
│   ├── models.py          # User, Vendor
│   └── admin.py
├── cars/                   # Car inventory models
│   ├── models.py          # Location, Car, CarImage
│   └── admin.py
├── bookings/               # Booking and Review models
│   ├── models.py          # Booking, Review
│   └── admin.py
├── payments/               # Payment and Coupon models
│   ├── models.py          # Payment, Coupon
│   └── admin.py
├── manage.py
├── requirements.txt
└── db.sqlite3             # SQLite database (development)
```

### 🎯 Next Steps

#### Week 2: Authentication & User Management

1. Create user registration API endpoint
2. Implement login with JWT tokens
3. Add email verification
4. Create password reset flow
5. Build frontend auth pages

### 🚀 Running the Server

```bash
# Activate virtual environment
source venv/bin/activate

# Run development server
python manage.py runserver

# Access admin panel
http://localhost:8000/admin
```

### 📝 Create Superuser

```bash
python manage.py createsuperuser
```

### 🔧 Technologies Used

- **Django 5.2.9** - Web framework
- **Django REST Framework 3.16** - API framework
- **Simple JWT 5.5** - JWT authentication
- **Django CORS Headers 4.9** - CORS support
- **Django Filter 25.2** - Advanced filtering
- **Pillow 12.0** - Image handling
- **SQLite** - Database (development)

### 📊 Database Schema

The database includes:

- 9 custom models
- Proper foreign key relationships
- Database indexes for performance
- JSON fields for flexible data (features, extras)
- Auto-generated fields (booking numbers, timestamps)

### 🎨 Features Implemented

- ✅ Custom User model with roles
- ✅ Vendor profiles
- ✅ Car inventory management
- ✅ Location-based car availability
- ✅ Booking system with auto-generated booking numbers
- ✅ Review and rating system
- ✅ Payment tracking
- ✅ Coupon/discount system
- ✅ Admin interface for all models

---

**Status:** Week 1 Complete ✅  
**Next:** Week 2 - Authentication APIs
