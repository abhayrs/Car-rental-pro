# Production Deployment Checklist

## ✅ Pre-Deployment Checklist

### Security

- [ ] Generate new `SECRET_KEY` for production
- [ ] Set `DEBUG=False`
- [ ] Configure `ALLOWED_HOSTS` with your domain
- [ ] Set `SECURE_SSL_REDIRECT=True`
- [ ] Set `SESSION_COOKIE_SECURE=True`
- [ ] Set `CSRF_COOKIE_SECURE=True`
- [ ] Configure `CSRF_TRUSTED_ORIGINS` with your frontend URL
- [ ] Set `SECURE_HSTS_SECONDS=31536000` (1 year)
- [ ] Set `SECURE_HSTS_INCLUDE_SUBDOMAINS=True`
- [ ] Set `SECURE_HSTS_PRELOAD=True`
- [ ] Review and rotate MongoDB credentials
- [ ] Ensure `.env` is in `.gitignore`

### Database

- [ ] MongoDB Atlas production cluster configured
- [ ] Database backups enabled
- [ ] Connection string uses production credentials
- [ ] IP whitelist configured (if applicable)

### Static Files

- [ ] `whitenoise` installed
- [ ] `STATIC_ROOT` configured
- [ ] Run `python manage.py collectstatic`

### Dependencies

- [ ] All packages in `requirements.txt` are up to date
- [ ] No development-only packages in production requirements

### Monitoring & Logging

- [ ] Logging level set appropriately (`INFO` or `WARNING`)
- [ ] Error tracking service configured (optional: Sentry)
- [ ] Application monitoring enabled

## 🚀 Render Deployment Steps

### 1. Environment Variables

Set these in Render dashboard:

```bash
# Required
MONGODB_NAME=car_rental_db
MONGODB_HOST=mongodb+srv://username:password@cluster.mongodb.net/?appName=Cluster0
SECRET_KEY=<generate-new-secret-key>
DEBUG=False
ALLOWED_HOSTS=yourapp.onrender.com
CORS_ALLOWED_ORIGINS=https://yourfrontend.vercel.app

# Security (Production)
SECURE_SSL_REDIRECT=True
SESSION_COOKIE_SECURE=True
CSRF_COOKIE_SECURE=True
SECURE_HSTS_SECONDS=31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS=True
SECURE_HSTS_PRELOAD=True
CSRF_TRUSTED_ORIGINS=https://yourapp.onrender.com,https://yourfrontend.vercel.app

# Logging
LOG_LEVEL=INFO
```

### 2. Render Configuration

| Setting            | Value                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------- |
| **Environment**    | Python 3                                                                                                  |
| **Root Directory** | `car-rental-backend`                                                                                      |
| **Build Command**  | `pip install -r requirements.txt && python manage.py migrate && python manage.py collectstatic --noinput` |
| **Start Command**  | `gunicorn car_rental_backend.wsgi:application`                                                            |

### 3. Generate Production SECRET_KEY

Run locally:

```bash
python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())'
```

Copy the output and use it as your `SECRET_KEY` in Render.

### 4. Post-Deployment

After deployment:

- [ ] Test user registration
- [ ] Test user login
- [ ] Test API endpoints
- [ ] Check static files are loading
- [ ] Verify HTTPS is working
- [ ] Test CORS from frontend
- [ ] Check application logs

## 🔍 Production Readiness Review

### What We Fixed

✅ **Security Headers**

- Added `SECURE_SSL_REDIRECT`
- Added `SESSION_COOKIE_SECURE`
- Added `CSRF_COOKIE_SECURE`
- Added `SECURE_BROWSER_XSS_FILTER`
- Added `SECURE_CONTENT_TYPE_NOSNIFF`
- Added `X_FRAME_OPTIONS`
- Added HSTS headers

✅ **Static Files**

- Added `whitenoise` for serving static files
- Configured `STATICFILES_STORAGE` for compression

✅ **Logging**

- Configured structured logging
- Console output for Render logs
- Configurable log levels

✅ **CSRF Protection**

- Added `CSRF_TRUSTED_ORIGINS` configuration

✅ **Environment Configuration**

- All sensitive data in environment variables
- Production-ready defaults

### Remaining Considerations

⚠️ **Optional Enhancements**:

- Add rate limiting (django-ratelimit)
- Add Sentry for error tracking
- Configure email backend for password resets
- Add database connection pooling
- Configure Redis for caching (optional)
- Add API throttling limits

## 📊 Health Check Endpoints

Consider adding a health check endpoint:

```python
# In urls.py
from django.http import JsonResponse

def health_check(request):
    return JsonResponse({'status': 'healthy'})

urlpatterns = [
    path('health/', health_check),
    # ... other patterns
]
```

## 🔐 Security Best Practices

1. **Never commit `.env` files**
2. **Rotate secrets regularly**
3. **Use strong passwords for MongoDB**
4. **Enable MongoDB Atlas IP whitelist**
5. **Monitor application logs**
6. **Keep dependencies updated**
7. **Use HTTPS everywhere**
8. **Implement rate limiting**
9. **Regular security audits**
10. **Backup database regularly**

## 📝 Maintenance

### Regular Tasks

- [ ] Update dependencies monthly
- [ ] Review application logs weekly
- [ ] Monitor database performance
- [ ] Check for security updates
- [ ] Rotate credentials quarterly
- [ ] Review and update CORS origins
- [ ] Test backup restoration

### Monitoring Metrics

- Response times
- Error rates
- Database query performance
- Memory usage
- CPU usage
- Request volume

## 🆘 Troubleshooting

### Common Issues

**Static files not loading:**

```bash
python manage.py collectstatic --noinput
```

**CORS errors:**

- Check `CORS_ALLOWED_ORIGINS` includes your frontend URL
- Ensure `CSRF_TRUSTED_ORIGINS` includes your backend URL

**Database connection errors:**

- Verify MongoDB connection string
- Check IP whitelist in MongoDB Atlas
- Ensure credentials are correct

**500 errors:**

- Check application logs in Render
- Verify all environment variables are set
- Ensure `DEBUG=False` in production
