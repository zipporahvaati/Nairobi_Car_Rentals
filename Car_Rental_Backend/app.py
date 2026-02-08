from flask import Flask
from flask_cors import CORS
from config import Config
from car_hiring_system import db
from car_hiring_system.routes.car_routes import car_routes

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

# Initialize SQLAlchemy
db.init_app(app)

# Register blueprints
app.register_blueprint(car_routes)

# Root route (optional, useful for testing)
@app.route("/")
def home():
    return "🚗 Car Hire Backend is running!"

# Function to seed sample cars safely
def seed_data():
    from car_hiring_system.models import Car

    # Get a set of existing cars (make + model)
    existing_cars = {(c.make, c.model) for c in Car.query.all()}

    # List of all cars you want in the database
    cars_to_seed = [
        ("Toyota", "Corolla", "Red"),
        ("Honda", "Civic", "Blue"),
        ("Mazda", "Demio", "Silver"),
        ("Subaru", "Forester", "Black"),
        ("Nissan", "X-Trail", "White"),
        ("Toyota", "Prado", "Gray"),
        ("Suzuki", "Swift", "Green")
    ]

    # Add only cars that don't exist yet
    for make, model, color in cars_to_seed:
        if (make, model) not in existing_cars:
            db.session.add(Car(make=make, model=model, color=color, available=True))

    db.session.commit()

# Create tables & sample data
with app.app_context():
    from car_hiring_system.models import Car, Customer
    db.create_all()

    # Add sample customer if none exists
    if Customer.query.count() == 0:
        customer = Customer(name="John Doe")
        db.session.add(customer)
        db.session.commit()

    # Seed cars safely
    seed_data()

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0")
