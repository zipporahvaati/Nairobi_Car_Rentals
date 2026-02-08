from flask import Blueprint, request, jsonify
from car_hiring_system.models import Car
from car_hiring_system import db

admin_routes = Blueprint("admin_routes", __name__)

@admin_routes.route("/api/admin/add_car", methods=["POST"])
def add_car():
    data = request.json
    new_car = Car(
        make=data.get("make"),
        model=data.get("model"),
        color=data.get("color"),
        available=True
    )
    db.session.add(new_car)
    db.session.commit()
    return jsonify({"success": True})
