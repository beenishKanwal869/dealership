from django.contrib import admin
from django.urls import include, path, re_path
from django.views.generic import TemplateView

app = TemplateView.as_view(template_name="index.html")
urlpatterns = [
    path("admin/", admin.site.urls),
    path("djangoapp/", include("djangoapp.urls")),
    path("about/", TemplateView.as_view(template_name="About.html")),
    path("contact/", TemplateView.as_view(template_name="Contact.html")),
    re_path(r"^(?:login|register|dealer/\d+|postreview/\d+)?/?$", app),
]
