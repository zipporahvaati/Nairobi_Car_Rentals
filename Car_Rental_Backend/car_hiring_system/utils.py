
#helper functions for formating or calculations

def format_car(car):
    """Return a dictionary of car info for API response."""
    return {
        "id": car.id,
        "make": car.make,
        "model": car.model,
        "color": car.color,
        "available": car.available,
        "rented_by": car.rented_by
    }

def format_customer(customer):
    """Return a dictionary of customer info for API response."""
    return {
        "id": customer.id,
        "name": customer.name,
        "rented_cars": [format_car(c) for c in customer.rented_cars]
    }
