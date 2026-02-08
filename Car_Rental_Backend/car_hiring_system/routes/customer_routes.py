from flask import Blueprint, jsonify
from car_hiring_system.models import Customer, Car

customer_routes = Blueprint("customer_routes", __name__)

@customer_routes.route("/api/customer/<int:customer_id>", methods=["GET"])
def customer_dashboard(customer_id):
    customer = Customer.query.get(customer_id)
    cars = Car.query.all()
    return jsonify({
        "customer": {"id": customer.id, "name": customer.name},
        "cars": [
            {"id": c.id, "make": c.make, "model": c.model, "color": c.color, "available": c.available}
            for c in cars
        ]
    })
