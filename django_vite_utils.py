"""
Django utilities for loading Vite manifest and assets
Add this to your Django app's utils.py or create a new file
"""

import json
import os
from typing import Dict, Optional, List
from django.conf import settings
from django.core.cache import cache


def load_vite_manifest() -> Optional[Dict]:
    """
    Load Vite manifest.json to get hashed asset filenames
    
    Returns:
        Dict with 'main' (JS file) and 'css' (list of CSS files)
        None if manifest not found or in development mode
    """
    # In development, return None to use Vite dev server
    if settings.DEBUG and os.environ.get('VITE_DEV_MODE', 'false').lower() == 'true':
        return None
    
    # Check cache first (cache for 5 minutes in production)
    cache_key = 'vite_manifest'
    manifest_data = cache.get(cache_key)
    if manifest_data is not None:
        return manifest_data
    
    # Determine manifest path
    # Try STATIC_ROOT first (for production), then STATICFILES_DIRS (for development)
    manifest_path = None
    
    if hasattr(settings, 'STATIC_ROOT') and settings.STATIC_ROOT:
        manifest_path = os.path.join(settings.STATIC_ROOT, 'react', 'manifest.json')
    
    if not manifest_path or not os.path.exists(manifest_path):
        if hasattr(settings, 'STATICFILES_DIRS') and settings.STATICFILES_DIRS:
            for static_dir in settings.STATICFILES_DIRS:
                potential_path = os.path.join(static_dir, 'manifest.json')
                if os.path.exists(potential_path):
                    manifest_path = potential_path
                    break
    
    if not manifest_path or not os.path.exists(manifest_path):
        print(f"Warning: Vite manifest.json not found. Checked: {manifest_path}")
        return None
    
    try:
        with open(manifest_path, 'r') as f:
            manifest = json.load(f)
            
            # Parse the manifest to get the main entry point
            index_entry = manifest.get('index.html', {})
            
            manifest_data = {
                'main': f"react/{index_entry.get('file', '')}",
                'css': [f"react/{css}" for css in index_entry.get('css', [])],
            }
            
            # Cache the result (5 minutes in production, don't cache in debug)
            if not settings.DEBUG:
                cache.set(cache_key, manifest_data, 300)
            
            return manifest_data
    
    except (FileNotFoundError, json.JSONDecodeError, KeyError) as e:
        print(f"Error loading Vite manifest: {e}")
        return None


def get_vite_assets() -> Dict[str, List[str]]:
    """
    Get Vite assets for template rendering
    
    Returns:
        Dict with 'scripts' and 'styles' lists
    """
    manifest = load_vite_manifest()
    
    if manifest is None:
        # Development mode - use Vite dev server
        return {
            'scripts': [
                'http://localhost:5173/@vite/client',
                'http://localhost:5173/src/main.tsx'
            ],
            'styles': [],
            'is_dev_mode': True
        }
    
    # Production mode - use built assets
    return {
        'scripts': [manifest['main']] if manifest.get('main') else [],
        'styles': manifest.get('css', []),
        'is_dev_mode': False
    }


def vite_assets_context(request):
    """
    Context processor to make Vite assets available in all templates
    
    Add to settings.py:
        TEMPLATES = [{
            'OPTIONS': {
                'context_processors': [
                    ...
                    'your_app.utils.vite_assets_context',
                ],
            },
        }]
    """
    return {
        'VITE_ASSETS': get_vite_assets(),
        'VITE_MANIFEST': load_vite_manifest(),
    }


# Alternative: Template tag approach
# Create this in your_app/templatetags/vite_tags.py

"""
from django import template
from your_app.utils import get_vite_assets

register = template.Library()

@register.inclusion_tag('vite/scripts.html')
def vite_scripts():
    assets = get_vite_assets()
    return {'scripts': assets['scripts'], 'is_dev': assets['is_dev_mode']}

@register.inclusion_tag('vite/styles.html')
def vite_styles():
    assets = get_vite_assets()
    return {'styles': assets['styles']}
"""

# Then create templates/vite/scripts.html:
"""
{% load static %}
{% if is_dev %}
    <script type="module" src="{{ scripts.0 }}"></script>
    <script type="module" src="{{ scripts.1 }}"></script>
{% else %}
    {% for script in scripts %}
        <script type="module" src="{% static script %}"></script>
    {% endfor %}
{% endif %}
"""

# And templates/vite/styles.html:
"""
{% load static %}
{% for style in styles %}
    <link rel="stylesheet" href="{% static style %}" />
{% endfor %}
"""
