from django.urls import path
from . import views

urlpatterns = [
    path("login", views.login_user),
    path("logout", views.logout_request),
    path("register", views.registration),
    path("get_dealers", views.get_dealers),
    path("get_dealers/<str:state>", views.get_dealers),
    path("dealer/<int:dealer_id>", views.get_dealer_details),
    path("reviews/dealer/<int:dealer_id>", views.get_dealer_reviews),
    path("add_review", views.add_review),
    path("get_cars", views.get_cars),
    path("products", views.get_products),
    path("product/<int:product_id>", views.get_product_details),
]
