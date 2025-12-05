from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    UserRegistrationView,
    CustomTokenObtainPairView,
    LogoutView,
    CurrentUserView,
    PasswordResetRequestView,
    PasswordResetConfirmView,
)

urlpatterns = [
    # Authentication
    path('auth/register', UserRegistrationView.as_view(), name='register'),
    path('auth/login', CustomTokenObtainPairView.as_view(), name='login'),
    path('auth/logout', LogoutView.as_view(), name='logout'),
    path('auth/token/refresh', TokenRefreshView.as_view(), name='token_refresh'),
    
    # Password Reset
    path('auth/password/forgot', PasswordResetRequestView.as_view(), name='password_reset_request'),
    path('auth/password/reset', PasswordResetConfirmView.as_view(), name='password_reset_confirm'),
    
    # User Profile
    path('users/me', CurrentUserView.as_view(), name='current_user'),
]
