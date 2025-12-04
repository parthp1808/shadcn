# Add these views to your Django views.py file (e.g., trade/views.py)
# This code should be added to your existing exisingapiviews.py or similar file

from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.shortcuts import render, redirect
from django.views.decorators.http import require_POST
import json

# Import the helper functions from the models file
# from .models import get_user_beta_ui_preference, set_user_beta_ui_preference


@login_required
def trades_report_view(request):
    """
    Main trades report view that routes to React or legacy based on user preference
    """
    # Check if user has beta UI enabled
    is_beta_ui = get_user_beta_ui_preference(request.user, 'trades_report')
    
    if is_beta_ui:
        # Serve the React version
        return render(request, 'trade/trades_report_react.html', {
            'is_beta_ui': True,
        })
    else:
        # Serve the legacy version (your existing Jinja2/Bootstrap template)
        return render(request, 'trade/filters.html', {
            'is_beta_ui': False,
        })


@login_required
def trades_report_legacy(request):
    """
    Explicitly serve the legacy trades report view
    Used when users want to switch back from beta
    """
    return render(request, 'trade/filters.html', {
        'is_beta_ui': False,
    })


@login_required
@require_POST
def toggle_beta_ui(request):
    """
    API endpoint to toggle beta UI preference
    """
    try:
        data = json.loads(request.body)
        page = data.get('page', 'trades_report')
        enabled = data.get('enabled', False)
        
        # Update user preference
        set_user_beta_ui_preference(request.user, page, enabled)
        
        return JsonResponse({
            'success': True,
            'enabled': enabled,
            'message': f'Beta UI {"enabled" if enabled else "disabled"} for {page}'
        })
    except Exception as e:
        return JsonResponse({
            'success': False,
            'error': str(e)
        }, status=400)


@login_required
def get_beta_ui_status(request):
    """
    API endpoint to get current beta UI status for a page
    """
    page = request.GET.get('page', 'trades_report')
    is_enabled = get_user_beta_ui_preference(request.user, page)
    
    return JsonResponse({
        'page': page,
        'enabled': is_enabled
    })


# Example URL patterns to add to your urls.py:
"""
from django.urls import path
from . import views

urlpatterns = [
    # Main trades report - automatically routes based on preference
    path('trades_report/', views.trades_report_view, name='trades_report'),
    
    # Legacy version - explicit
    path('trades_report/legacy/', views.trades_report_legacy, name='trades_report_legacy'),
    
    # Beta UI toggle API
    path('api/beta-ui/toggle/', views.toggle_beta_ui, name='toggle_beta_ui'),
    path('api/beta-ui/status/', views.get_beta_ui_status, name='beta_ui_status'),
    
    # Your existing API endpoints
    path('api/trade-report/', views.ReportTableJSON.as_view(), name='api_trade_report'),
    # ... other existing URLs
]
"""
