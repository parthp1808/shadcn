#!/usr/bin/env python3
"""
Django React Integration Checker
Verifies that all components are properly set up
"""

import os
import sys
import json
from pathlib import Path

class Colors:
    GREEN = '\033[92m'
    YELLOW = '\033[93m'
    RED = '\033[91m'
    BLUE = '\033[94m'
    END = '\033[0m'

def print_header(text):
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}")
    print(f"{Colors.BLUE}{text:^60}{Colors.END}")
    print(f"{Colors.BLUE}{'='*60}{Colors.END}\n")

def print_success(text):
    print(f"{Colors.GREEN}✓ {text}{Colors.END}")

def print_warning(text):
    print(f"{Colors.YELLOW}⚠ {text}{Colors.END}")

def print_error(text):
    print(f"{Colors.RED}✗ {text}{Colors.END}")

def check_file_exists(path, name):
    """Check if a file exists"""
    if os.path.exists(path):
        print_success(f"{name} exists: {path}")
        return True
    else:
        print_error(f"{name} not found: {path}")
        return False

def check_react_build():
    """Check React build configuration and output"""
    print_header("React Build Check")
    
    checks_passed = 0
    total_checks = 0
    
    # Check vite.config.ts
    total_checks += 1
    if check_file_exists('vite.config.ts', 'Vite config'):
        with open('vite.config.ts', 'r') as f:
            content = f.read()
            if "base: '/static/react/'" in content:
                print_success("  Base path configured correctly")
                checks_passed += 1
            else:
                print_warning("  Base path may not be configured")
    
    # Check dist directory
    total_checks += 1
    if os.path.exists('dist'):
        print_success("dist/ directory exists")
        checks_passed += 1
        
        # Check manifest.json
        total_checks += 1
        if os.path.exists('dist/manifest.json'):
            print_success("  manifest.json exists")
            checks_passed += 1
            
            with open('dist/manifest.json', 'r') as f:
                manifest = json.load(f)
                if 'index.html' in manifest:
                    print_success(f"  Entry point: {manifest['index.html'].get('file', 'unknown')}")
                    
                    css_files = manifest['index.html'].get('css', [])
                    print_success(f"  CSS files: {len(css_files)}")
        else:
            print_error("  manifest.json not found - run 'pnpm build'")
        
        # Check assets directory
        total_checks += 1
        if os.path.exists('dist/assets'):
            asset_count = len(list(Path('dist/assets').glob('*')))
            print_success(f"  assets/ directory exists with {asset_count} files")
            checks_passed += 1
        else:
            print_error("  assets/ directory not found")
    else:
        print_warning("dist/ directory not found - run 'pnpm build' first")
    
    return checks_passed, total_checks

def check_django_templates():
    """Check Django template files"""
    print_header("Django Templates Check")
    
    checks_passed = 0
    total_checks = 0
    
    # Check React template
    total_checks += 1
    template_path = 'templates/trade/trades_report_react.html'
    if check_file_exists(template_path, 'React template'):
        checks_passed += 1
        
        with open(template_path, 'r') as f:
            content = f.read()
            
            if 'DJANGO_CONTEXT' in content:
                print_success("  DJANGO_CONTEXT configured")
            else:
                print_warning("  DJANGO_CONTEXT may be missing")
            
            if 'VITE_MANIFEST' in content:
                print_success("  VITE_MANIFEST loading configured")
            else:
                print_warning("  VITE_MANIFEST may not be configured")
    
    return checks_passed, total_checks

def check_django_integration():
    """Check Django integration files"""
    print_header("Django Integration Files Check")
    
    checks_passed = 0
    total_checks = 0
    
    files = {
        'django_models.py': 'UserPreference model',
        'django_views.py': 'Django views',
        'django_vite_utils.py': 'Vite utilities',
    }
    
    for file, name in files.items():
        total_checks += 1
        if check_file_exists(file, name):
            checks_passed += 1
    
    return checks_passed, total_checks

def check_react_components():
    """Check React component files"""
    print_header("React Components Check")
    
    checks_passed = 0
    total_checks = 0
    
    files = {
        'src/lib/navigation.ts': 'Navigation utilities',
        'src/components/beta-ui-toggle.tsx': 'Beta UI toggle component',
        'src/components/layout/header.tsx': 'Header component',
    }
    
    for file, name in files.items():
        total_checks += 1
        if check_file_exists(file, name):
            checks_passed += 1
            
            # Check for specific imports/content
            with open(file, 'r') as f:
                content = f.read()
                
                if file == 'src/components/layout/header.tsx':
                    if 'BetaUIToggle' in content:
                        print_success("  BetaUIToggle imported")
                    else:
                        print_warning("  BetaUIToggle may not be imported")
    
    return checks_passed, total_checks

def check_documentation():
    """Check documentation files"""
    print_header("Documentation Check")
    
    checks_passed = 0
    total_checks = 0
    
    docs = {
        'DJANGO_INTEGRATION.md': 'Integration guide',
        'DJANGO_QUICKSTART.md': 'Quick start guide',
        'build_and_deploy.sh': 'Build script',
    }
    
    for file, name in docs.items():
        total_checks += 1
        if check_file_exists(file, name):
            checks_passed += 1
    
    return checks_passed, total_checks

def main():
    print(f"\n{Colors.BLUE}Django React Integration Checker{Colors.END}")
    print(f"{Colors.BLUE}Checking integration status...{Colors.END}")
    
    all_checks = 0
    all_passed = 0
    
    # Run all checks
    passed, total = check_react_build()
    all_passed += passed
    all_checks += total
    
    passed, total = check_django_templates()
    all_passed += passed
    all_checks += total
    
    passed, total = check_django_integration()
    all_passed += passed
    all_checks += total
    
    passed, total = check_react_components()
    all_passed += passed
    all_checks += total
    
    passed, total = check_documentation()
    all_passed += passed
    all_checks += total
    
    # Summary
    print_header("Summary")
    percentage = (all_passed / all_checks * 100) if all_checks > 0 else 0
    
    if percentage == 100:
        print_success(f"All checks passed! ({all_passed}/{all_checks})")
        print("\n✨ Your integration is ready!")
        print("\nNext steps:")
        print("  1. Copy django_models.py code to your Django models.py")
        print("  2. Copy django_views.py code to your Django views.py")
        print("  3. Update your Django urls.py")
        print("  4. Run: python manage.py makemigrations && python manage.py migrate")
        print("  5. Build React: pnpm build")
        print("  6. Deploy: ./build_and_deploy.sh /path/to/django/static/react")
        print("\nSee DJANGO_QUICKSTART.md for details.")
    elif percentage >= 70:
        print_warning(f"Most checks passed ({all_passed}/{all_checks} - {percentage:.0f}%)")
        print("\n⚠️  Review the warnings above and complete missing steps")
    else:
        print_error(f"Some checks failed ({all_passed}/{all_checks} - {percentage:.0f}%)")
        print("\n❌ Please address the errors above")
        print("\nSee DJANGO_INTEGRATION.md for setup instructions")
    
    print(f"\n{Colors.BLUE}{'='*60}{Colors.END}\n")
    
    return 0 if percentage == 100 else 1

if __name__ == '__main__':
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print("\n\nCheck cancelled by user")
        sys.exit(1)
    except Exception as e:
        print(f"\n{Colors.RED}Error: {e}{Colors.END}")
        sys.exit(1)
