from django.urls import path
from .views import CookieTokenObtainPairView, CookieTokenRefreshView, LogoutView, UserProfileView

urlpatterns = [
    path('login/', CookieTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('refresh/', CookieTokenRefreshView.as_view(), name='token_refresh'),
    path('logout/', LogoutView.as_view(), name='token_logout'),
    path('profile/', UserProfileView.as_view(), name='my_profile'),
    path('profile/<str:username>/', UserProfileView.as_view(), name='user_profile'),
]
