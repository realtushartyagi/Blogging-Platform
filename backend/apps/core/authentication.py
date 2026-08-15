from rest_framework_simplejwt.authentication import JWTAuthentication
from django.conf import settings

class CookieJWTAuthentication(JWTAuthentication):
    """
    Custom authentication class that extracts the JWT from an HttpOnly cookie
    instead of the Authorization header.
    """
    def authenticate(self, request):
        # The frontend will send the access token in an HttpOnly cookie named 'access_token'
        raw_token = request.COOKIES.get('access_token') or None
        
        # If no cookie is present, fallback to the default header-based authentication
        if raw_token is None:
            return super().authenticate(request)
            
        # Validate the token
        validated_token = self.get_validated_token(raw_token)
        
        # Return the user and the validated token
        return self.get_user(validated_token), validated_token
