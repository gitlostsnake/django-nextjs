"""
URL configuration for project project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/4.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
import json

from django.contrib import admin
from django.http import JsonResponse
from django.urls import path, include
from django.views.decorators.csrf import ensure_csrf_cookie
from django.views.decorators.csrf import csrf_protect
from django.utils.decorators import method_decorator
from django.views import View


def health(_request):
    return JsonResponse({"ok": True, "app": "django", "status": "healthy"})

@ensure_csrf_cookie
def csrf_seed(_request):
    # Sets csrftoken cookie; body can be anything
    return JsonResponse({"detail": "ok"})

@method_decorator(csrf_protect, name="dispatch")
class ContactView(View):
    def post(self, request):
        try:
            payload = json.loads(request.body.decode("utf-8"))
        except Exception:
            return JsonResponse({"error": "invalid json"}, status=400)

        email = payload.get("email")
        message = payload.get("message")
        if not email or not message:
            return JsonResponse({"error": "missing fields"}, status=400)

        # TODO: store in DB, send email, create ticket, etc.
        return JsonResponse({"ok": True})


urlpatterns = [
    path('admin/', admin.site.urls),
    # Django auth urls
    path("accounts/", include("django.contrib.auth.urls")),
    path("accounts/", include("accounts.urls")),
    path("health", health),
    path("csrf/", csrf_seed),  # GET - seeds csrftoken cookie
    path("contact/", ContactView.as_view()),  # POST
]