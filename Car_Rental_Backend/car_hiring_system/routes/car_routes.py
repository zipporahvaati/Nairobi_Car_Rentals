from flask import Blueprint, jsonify, request, current_app
from car_hiring_system import db
from car_hiring_system.models import Car, Customer

car_routes = Blueprint("car_routes", __name__)

@car_routes.route("/api/cars", methods=["GET"])
def get_cars():
    try:
        cars = Car.query.all()
        return jsonify([
            {
                "id": c.id,
                "make": c.make,
                "model": c.model,
                "color": c.color,
                "available": c.available
            } for c in cars
        ])
    except Exception as e:
        current_app.logger.error(f"Error fetching cars: {e}")
        return jsonify({"success": False, "message": "Error fetching cars"}), 500

@car_routes.route("/api/rent/<int:car_id>", methods=["POST"])
def rent_car(car_id):
    try:
        car = Car.query.get(car_id)
        if not car:
            return jsonify({"success": False, "message": "Car not found"}), 404
        
        customer = Customer.query.get(1)  # replace with logged-in user logic
        if not customer:
            return jsonify({"success": False, "message": "Customer not found"}), 404

        if car.available:
            car.available = False
            car.rented_by = customer.id
            db.session.commit()
            return jsonify({"success": True})
        else:
            return jsonify({"success": False, "message": "Car not available"}), 400
    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Error renting car: {e}")
        return jsonify({"success": False, "message": "Error renting car"}), 500

@car_routes.route("/api/return/<int:car_id>", methods=["POST"])
def return_car(car_id):
    try:
        car = Car.query.get(car_id)
        if not car:
            return jsonify({"success": False, "message": "Car not found"}), 404

        if not car.available:
            car.available = True
            car.rented_by = None
            db.session.commit()
            return jsonify({"success": True})
        else:
            return jsonify({"success": False, "message": "Car not rented"}), 400
    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Error returning car: {e}")
        return jsonify({"success": False, "message": "Error returning car"}), 500
