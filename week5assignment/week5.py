# Base class for the polymorphism challenge
class Vehicle:
    def move(self):
        raise NotImplementedError("Subclasses must implement this method")

# Derived class for Car
class Car(Vehicle):
    def move(self):
        print("Driving 🚗")

# Derived class for Plane
class Plane(Vehicle):
    def move(self):
        print("Flying ✈️")

# Derived class for Boat
class Boat(Vehicle):
    def move(self):
        print("Sailing 🚤")

# Test the polymorphism
def main():
    vehicles = [Car(), Plane(), Boat()]
    for vehicle in vehicles:
        vehicle.move()

if __name__ == "__main__":
    main()