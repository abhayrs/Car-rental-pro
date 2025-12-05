from django.db import models
from users.models import Vendor


class Location(models.Model):
    """Location model for car availability"""
    
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    country = models.CharField(max_length=100)
    zip_code = models.CharField(max_length=20, blank=True)
    latitude = models.DecimalField(max_digits=10, decimal_places=8, null=True, blank=True)
    longitude = models.DecimalField(max_digits=11, decimal_places=8, null=True, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'locations'
        ordering = ['city']
    
    def __str__(self):
        return f"{self.city}, {self.state}"


class Car(models.Model):
    """Car model for rental vehicles"""
    
    CATEGORY_CHOICES = (
        ('sedan', 'Sedan'),
        ('suv', 'SUV'),
        ('luxury', 'Luxury'),
        ('sports', 'Sports'),
        ('van', 'Van'),
    )
    
    TRANSMISSION_CHOICES = (
        ('automatic', 'Automatic'),
        ('manual', 'Manual'),
    )
    
    FUEL_CHOICES = (
        ('petrol', 'Petrol'),
        ('diesel', 'Diesel'),
        ('electric', 'Electric'),
        ('hybrid', 'Hybrid'),
    )
    
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('active', 'Active'),
        ('inactive', 'Inactive'),
        ('maintenance', 'Maintenance'),
    )
    
    vendor = models.ForeignKey(Vendor, on_delete=models.CASCADE, related_name='cars')
    location = models.ForeignKey(Location, on_delete=models.SET_NULL, null=True, related_name='cars')
    
    make = models.CharField(max_length=100)
    model = models.CharField(max_length=100)
    year = models.IntegerField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    transmission = models.CharField(max_length=20, choices=TRANSMISSION_CHOICES)
    fuel_type = models.CharField(max_length=20, choices=FUEL_CHOICES)
    seats = models.IntegerField()
    mileage = models.IntegerField(null=True, blank=True, help_text="km/l or mpg")
    color = models.CharField(max_length=50, blank=True)
    plate_number = models.CharField(max_length=50, unique=True)
    vin_number = models.CharField(max_length=100, unique=True, blank=True, null=True)
    
    price_per_hour = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    price_per_day = models.DecimalField(max_digits=10, decimal_places=2)
    price_per_week = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    
    features = models.JSONField(default=dict, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    is_featured = models.BooleanField(default=False)
    
    rating = models.DecimalField(max_digits=3, decimal_places=2, default=0.00)
    total_reviews = models.IntegerField(default=0)
    total_bookings = models.IntegerField(default=0)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'cars'
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['vendor', 'status']),
            models.Index(fields=['location', 'status']),
            models.Index(fields=['category']),
            models.Index(fields=['price_per_day']),
        ]
    
    def __str__(self):
        return f"{self.make} {self.model} ({self.year})"


class CarImage(models.Model):
    """Car images model"""
    
    car = models.ForeignKey(Car, on_delete=models.CASCADE, related_name='images')
    image_url = models.ImageField(upload_to='cars/')
    is_primary = models.BooleanField(default=False)
    display_order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'car_images'
        ordering = ['display_order']
    
    def __str__(self):
        return f"Image for {self.car}"
