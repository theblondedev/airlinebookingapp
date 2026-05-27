from pymongo import MongoClient
from pymongo.server_api import ServerApi
from dotenv import load_dotenv
import os

from pathlib import Path
load_dotenv(dotenv_path=Path(".env.local"))

uri = os.getenv("MONGODB_URI")

print("URI =", uri)

def make_aiports():
    tzNZST = 'Pacific/Auckland'
    tzCSTZ = 'Pacific/Chatham'
    tzAEST = 'Australia/Sydney'

    rows = [
        ('NZNE', 'Dairy Flat Airport', 'Auckland North Shore', tzNZST),
        ('NZRO', 'Rotorua Airport', 'Rotorua / Bay of Plenty', tzNZST),
        ('NZCI', 'Tuuta Airport', 'Chatham Islands', tzCSTZ),
        ('NZGB', 'Claris Airport', 'Great Barrier Island', tzNZST),
        ('NZTL', 'Lake Tekapo Airport', 'Mackenzie District', tzNZST),
        ('YSSY', 'Sydney Airport', 'New South Wales, Australia', tzAEST),
    ]
    airports = []
    for code, name, region, tz in rows:
        airports.append({"name": name, "code": code, "region": region, "tz": tz
                         })

    return airports

def main():
        client = MongoClient(uri, server_api=ServerApi('1'))

        db = client['airline']
        collection = db['airports']

        airports = make_aiports()
        collection.insert_many(airports)

        print("Airports inserted successfully")

if __name__ == '__main__':
            main()