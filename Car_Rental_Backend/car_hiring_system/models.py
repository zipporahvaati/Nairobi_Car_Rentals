from car_hiring_system import db

class Customer(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False)
    # Add more fields as needed, e.g., email, phone

class Car(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    make = db.Column(db.String(50), nullable=False)
    model = db.Column(db.String(50), nullable=False)
    color = db.Column(db.String(20), nullable=False)
    available = db.Column(db.Boolean, default=True)
    rented_by = db.Column(db.Integer, db.ForeignKey('customer.id'), nullable=True)
