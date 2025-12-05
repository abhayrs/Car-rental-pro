from django.contrib import admin
from .models import Location, Car, CarImage


@admin.register(Location)
class LocationAdmin(admin.ModelAdmin):
    list_display = ('city', 'state', 'country', 'is_active')
    list_filter = ('is_active', 'country', 'state')
    search_fields = ('city', 'state', 'country')


class CarImageInline(admin.TabularInline):
    model = CarImage
    extra = 1


@admin.register(Car)
class CarAdmin(admin.ModelAdmin):
    list_display = ('make', 'model', 'year', 'category', 'vendor', 'status', 'price_per_day', 'rating')
    list_filter = ('status', 'category', 'transmission', 'fuel_type')
    search_fields = ('make', 'model', 'plate_number')
    readonly_fields = ('created_at', 'updated_at')
    inlines = [CarImageInline]
