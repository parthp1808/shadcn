# Add this to your Django app's models.py file
# For example: trade/models.py or accounts/models.py

from django.db import models
from django.contrib.auth.models import User


class UserPreference(models.Model):
    """
    Model to store user preferences including beta UI toggles
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='preferences')
    
    # Beta UI toggles for different pages
    trades_report_beta_ui = models.BooleanField(
        default=False,
        help_text="Enable beta React UI for Trades Report page"
    )
    
    # You can add more beta switches for other pages as you migrate them
    # exposure_report_beta_ui = models.BooleanField(default=False)
    # risk_appetite_beta_ui = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "User Preference"
        verbose_name_plural = "User Preferences"
    
    def __str__(self):
        return f"{self.user.username}'s preferences"


# Helper function to get or create user preferences
def get_user_beta_ui_preference(user, page='trades_report'):
    """
    Get beta UI preference for a specific page
    
    Args:
        user: Django User object
        page: Page identifier (e.g., 'trades_report')
    
    Returns:
        bool: Whether beta UI is enabled for this user and page
    """
    if not user.is_authenticated:
        return False
    
    preferences, created = UserPreference.objects.get_or_create(user=user)
    
    field_name = f"{page}_beta_ui"
    return getattr(preferences, field_name, False)


def set_user_beta_ui_preference(user, page, enabled):
    """
    Set beta UI preference for a specific page
    
    Args:
        user: Django User object
        page: Page identifier (e.g., 'trades_report')
        enabled: Boolean value to set
    """
    if not user.is_authenticated:
        return
    
    preferences, created = UserPreference.objects.get_or_create(user=user)
    field_name = f"{page}_beta_ui"
    setattr(preferences, field_name, enabled)
    preferences.save()
