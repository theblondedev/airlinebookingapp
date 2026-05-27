from pymongo import MongoClient
from pymongo.server_api import ServerApi
from dotenv import load_dotenv
import os

from pathlib import Path
load_dotenv(dotenv_path=Path(__file__).parent / ".env.local")

uri = os.getenv("MONGODB_URI")

print("URI:", uri)


def make_passengers():

    checkm = {}

    passengers = []
    fcsv = 'randomnames.csv'
    with open(fcsv) as fin:
        for n, line in enumerate(fin):
            items = line.strip().split(',')
            cid = int(items[0])
            title = items[1]
            firstname = items[2]
            lastname = items[3]
            gender = items[4]
            email = items[5]
            entry = {'title': title, 'firstname': firstname, 'lastname': lastname, 'gender': gender, 'email': email}

            if email in checkm:
                print('email already in database')
                print (entry, n)
                print(checkm[email])
            else:
                passengers.append(entry)
                checkm[email] = entry, n

    return passengers

def main():
    passengers = make_passengers()
    print(len(passengers))

    client = MongoClient(uri, server_api=ServerApi('1'))
    db = client['airline']
    collection = db['passengers']

    result = collection.insert_many(passengers)

    print(f"Inserted {len(result.inserted_ids)} passengers into MongoDB")

if __name__ == '__main__':
        try:
            main()
        except Exception as e:
            print(e)