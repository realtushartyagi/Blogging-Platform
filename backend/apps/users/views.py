from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from rest_framework.response import Response
from django.conf import settings
from rest_framework import status

class CookieTokenObtainPairView(TokenObtainPairView):
    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        
        if response.status_code == 200:
            access_token = response.data.get('access')
            refresh_token = response.data.get('refresh')
            
            # Set cookies
            response.set_cookie(
                'access_token',
                access_token,
                max_age=settings.SIMPLE_JWT['ACCESS_TOKEN_LIFETIME'].total_seconds(),
                httponly=True,
                samesite='Lax',
                secure=not settings.DEBUG # True in production
            )
            response.set_cookie(
                'refresh_token',
                refresh_token,
                max_age=settings.SIMPLE_JWT['REFRESH_TOKEN_LIFETIME'].total_seconds(),
                httponly=True,
                samesite='Lax',
                secure=not settings.DEBUG
            )
            
            # Remove tokens from the JSON body for extra security against XSS
            del response.data['access']
            del response.data['refresh']
            response.data['message'] = 'Authentication successful.'
            
        return response

class CookieTokenRefreshView(TokenRefreshView):
    def post(self, request, *args, **kwargs):
        # The default TokenRefreshView expects 'refresh' in the request data.
        # We need to extract it from the HttpOnly cookie and inject it into the request data.
        refresh_token = request.COOKIES.get('refresh_token')
        
        if refresh_token:
            # Need to modify the request POST data, but request.data is immutable
            # by default in some DRF contexts, so we pass it in the expected format.
            request.data['refresh'] = refresh_token
            
        response = super().post(request, *args, **kwargs)
        
        if response.status_code == 200:
            access_token = response.data.get('access')
            refresh_token = response.data.get('refresh') # Might be new if rotating
            
            response.set_cookie(
                'access_token',
                access_token,
                max_age=settings.SIMPLE_JWT['ACCESS_TOKEN_LIFETIME'].total_seconds(),
                httponly=True,
                samesite='Lax',
                secure=not settings.DEBUG
            )
            
            if refresh_token:
                response.set_cookie(
                    'refresh_token',
                    refresh_token,
                    max_age=settings.SIMPLE_JWT['REFRESH_TOKEN_LIFETIME'].total_seconds(),
                    httponly=True,
                    samesite='Lax',
                    secure=not settings.DEBUG
                )
                del response.data['refresh']
            
            del response.data['access']
            response.data['message'] = 'Token refreshed successfully.'
            
        return response

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self, request, *args, **kwargs):
        response = Response({'message': 'Successfully logged out.'}, status=status.HTTP_200_OK)
        # Clear the HttpOnly cookies
        response.delete_cookie('access_token')
        response.delete_cookie('refresh_token')
        return response

from rest_framework import generics
from .models import User
from .serializers import UserProfileSerializer, PublicUserProfileSerializer
from rest_framework.permissions import IsAuthenticatedOrReadOnly

class UserProfileView(generics.RetrieveUpdateAPIView):
    """
    API endpoint for viewing and editing a user's profile.
    """
    queryset = User.objects.all()
    lookup_field = 'username'
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def get_serializer_class(self):
        # If requesting own profile, return full serializer (with email)
        # Otherwise, return public serializer
        if self.request.user.is_authenticated and self.request.user.username == self.kwargs.get('username'):
            return UserProfileSerializer
        return PublicUserProfileSerializer
        
    def get_object(self):
        # If no username provided, return current user
        if 'username' not in self.kwargs and self.request.user.is_authenticated:
            self.kwargs['username'] = self.request.user.username
        return super().get_object()
