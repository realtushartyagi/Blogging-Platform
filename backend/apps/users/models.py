import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils.translation import gettext_lazy as _

class User(AbstractUser):
    """
    Custom user model for Aureon.
    Extends Django's AbstractUser to use UUIDs, require unique emails,
    and add profile-specific fields.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    email = models.EmailField(_('email address'), unique=True)
    
    # Profile fields
    bio = models.TextField(max_length=500, blank=True, null=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    social_links = models.JSONField(default=dict, blank=True)
    
    # Use email for login instead of username? The requirement didn't explicitly ask for email login,
    # but unique email is required. We'll keep standard username login for now to match default auth,
    # or we can switch to email. Let's keep it simple and default.

    def __str__(self):
        return self.username
