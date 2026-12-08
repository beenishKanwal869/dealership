from flask import Flask, jsonify, request

app = Flask(__name__)

PRODUCTS = [
    {"id": 1, "make": "Toyota", "model": "Camry", "year": 2023, "type": "Sedan", "price_usd": 26420,
     "mpg": 32, "seats": 5, "in_stock": True, "description": "Reliable midsize sedan with a smooth hybrid option."},
    {"id": 2, "make": "Toyota", "model": "RAV4", "year": 2023, "type": "SUV", "price_usd": 28475,
     "mpg": 30, "seats": 5, "in_stock": True, "description": "Compact SUV with all-wheel drive and roomy cargo space."},
    {"id": 3, "make": "Honda", "model": "Civic", "year": 2023, "type": "Sedan", "price_usd": 23950,
     "mpg": 36, "seats": 5, "in_stock": True, "description": "Efficient compact sedan with a quiet cabin."},
    {"id": 4, "make": "Honda", "model": "CR-V", "year": 2023, "type": "SUV", "price_usd": 29500,
     "mpg": 29, "seats": 5, "in_stock": False, "description": "Family SUV known for comfort and resale value."},
    {"id": 5, "make": "Ford", "model": "F-150", "year": 2023, "type": "Truck", "price_usd": 36500,
     "mpg": 22, "seats": 6, "in_stock": True, "description": "Full-size pickup built for towing and work."},
    {"id": 6, "make": "Ford", "model": "Mustang", "year": 2023, "type": "Coupe", "price_usd": 32515,
     "mpg": 24, "seats": 4, "in_stock": True, "description": "Two-door performance coupe with a V8 option."},
]


@app.route("/health")
def health():
    return jsonify({"status": "ok"})


@app.route("/products")
def products():
    make = request.args.get("make")
    items = [p for p in PRODUCTS if not make or p["make"].lower() == make.lower()]
    return jsonify({"count": len(items), "products": items})


@app.route("/products/<int:pid>")
def product(pid):
    for p in PRODUCTS:
        if p["id"] == pid:
            return jsonify(p)
    return jsonify({"error": "Product not found"}), 404


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5060)
