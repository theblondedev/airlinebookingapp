from pymongo import MongoClient
from pymongo.server_api import ServerApi
from dotenv import load_dotenv
import os
from datetime import datetime

# load env
load_dotenv(".env.local")

uri = os.getenv("MONGODB_URI")
print("URI =", uri)


def main():

    print(" Running bookings script")

    client = MongoClient(uri, server_api=ServerApi("1"))
    db = client["airline"]

    # get first passenger + flight
    passenger = db.passengers.find_one()
    schedule = db.schedules.find_one()

    print("Passenger found:", passenger is not None)
    print("Schedule found:", schedule is not None)

    if not passenger or not schedule:
        print(" No passenger or schedule data")
        return

    booking = {
        "passengerId": passenger["_id"],
        "scheduleId": schedule["_id"],
        "seat": "1A",
        "status": "CONFIRMED",
        "bookingDate": datetime.utcnow()
    }

    result = db.bookings.insert_one(booking)

    print(" Booking inserted:", result.inserted_id)


#run script
if __name__ == "__main__":
    main()