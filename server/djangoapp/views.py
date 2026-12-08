import json
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import CarModel
from .restapis import analyze_review_sentiments, get_product_request, get_request, post_review


@csrf_exempt
def login_user(request):
    data = json.loads(request.body)
    user = authenticate(username=data.get("userName"), password=data.get("password"))
    if user is None:
        return JsonResponse({"error": "Invalid credentials"}, status=401)
    login(request, user)
    return JsonResponse({"userName": user.username, "status": "Authenticated"})


def logout_request(request):
    logout(request)
    return JsonResponse({"userName": ""})


@csrf_exempt
def registration(request):
    d = json.loads(request.body)
    if User.objects.filter(username=d["userName"]).exists():
        return JsonResponse({"userName": d["userName"], "error": "Already Registered"})
    user = User.objects.create_user(
        username=d["userName"], password=d["password"], first_name=d["firstName"],
        last_name=d["lastName"], email=d["email"])
    login(request, user)
    return JsonResponse({"userName": user.username, "status": "Authenticated"})


def get_dealers(request, state="All"):
    path = "/fetchDealers" if state == "All" else f"/fetchDealers/{state}"
    return JsonResponse({"status": 200, "dealers": get_request(path) or []})


def get_dealer_details(request, dealer_id):
    return JsonResponse({"status": 200, "dealer": get_request(f"/fetchDealer/{dealer_id}")})


def get_dealer_reviews(request, dealer_id):
    reviews = get_request(f"/fetchReviews/dealer/{dealer_id}") or []
    for r in reviews:
        r["sentiment"] = analyze_review_sentiments(r["review"]).get("sentiment")
    return JsonResponse({"status": 200, "reviews": reviews})


@csrf_exempt
def add_review(request):
    if request.user.is_anonymous:
        return JsonResponse({"status": 403, "message": "Unauthorized"})
    post_review(json.loads(request.body))
    return JsonResponse({"status": 200})


def get_cars(request):
    cars = [{"CarModel": m.name, "CarMake": m.car_make.name}
            for m in CarModel.objects.select_related("car_make")]
    return JsonResponse({"CarModels": cars})


def get_products(request):
    make = request.GET.get("make")
    data, status = get_product_request(f"/products?make={make}" if make else "/products")
    return JsonResponse(data, status=status)


def get_product_details(request, product_id):
    data, status = get_product_request(f"/products/{product_id}")
    return JsonResponse(data, status=status)
