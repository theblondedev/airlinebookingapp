from pymongo import MongoClient
from pymongo.server_api import ServerApi
from dotenv import load_dotenv
import os
import arrow
import certifi
from pymongo import UpdateOne


load_dotenv(".env.local")

uri = os.getenv("MONGODB_URI")
print("URI =", uri)


tzNZST = 'Pacific/Auckland'
tzCSTZ = 'Pacific/Chatham'
tzAEST = 'Australia/Sydney'
tzd = {'NZNE': tzNZST, 'NZRO': tzNZST, 'NZGB': tzNZST, 'NZTL': tzNZST, 'NZCI': tzCSTZ, 'YSSY': tzAEST  }

def add_time(dt, duration):
    h, m, s = duration.split(':')
    return dt.shift(hours=int(h), minutes=int(m), seconds=int(s))

def generate_entries(datestart, dayspan, routes):

    prefix = 'FN'
    dt0 = arrow.get(datestart)

    entries = []

    for n in range(dayspan):
        dt = dt0.shift(days=n)
        dow = dt.isoweekday()
        dtstr = dt.format('YYYY-MM-DD')

        for tag, orig, dest, depTime, fltTime, seats, opDays, price in routes:
            if dow not in opDays:
                continue

            flightNo = f"{prefix}-{tag:03d}"

            tz1 = tzd[orig]
            tz2 = tzd[dest]

            depDate = arrow.get(f"{dtstr}T{depTime}", tzinfo=tz1)
            arrDate = add_time(depDate, fltTime).to(tz2)

            #print(str(depDate), depDate, tz1, arrDate, tz2)

            entry = {
                "flightNo": flightNo,
                'origin': orig,
                'dest': dest,
                'depDate': depDate.datetime,
                'arrDate': arrDate.datetime,
                'seats': seats,
                'price': price,
                'bookings': []
            }

            entries.append(entry)
    return entries

def main (datestart='2026-05-01', dayspan=30):
    routes = [
        (1, 'NZNE', 'YSSY', '11:00:00', '03:00:00', 6, (5,),450),
        (2, 'YSSY', 'NZNE', '15:30:00', '03:30:00', 6, (7,),450),
        (3, 'NZNE', 'NZRO', '06:00:00', '01:45:00', 4, (1,2,3,4,5),120),
        (4, 'NZRO', 'NZNE', '10:00:00', '01:45:00', 4, (1,2,3,4,5),120),
        (5, 'NZNE', 'NZRO', '14:00:00', '01:45:00', 4, (1,2,3,4,5),120),
        (6, 'NZRO', 'NZNE', '18:00:00', '01:45:00', 4, (1,2,3,4,5),120),
        (7, 'NZNE', 'NZGB', '08:00:00', '00:45:00', 4, (1,3,5),95),
        (8, 'NZGB', 'NZNE', '09:00:00', '00:45:00', 4, (2,4,6),95),
        (9, 'NZNE', 'NZCI', '17:00:00', '03:15:00', 5, (2,5),280),
        (10, 'NZCI', 'NZNE', '10:00:00', '02:00:00', 5, (3,6),280),
        (11, 'NZNE', 'NZTL', '09:00:00', '01:15:00', 5, (1,),150),
        (12, 'NZTL', 'NZNE', '11:00:00', '01:15:00', 5, (2,),150),
    ]

    entries = generate_entries(datestart, dayspan, routes)
    print("Load3: got",len(entries), "document entries")

    client = MongoClient(uri,
                         tlsCAFile=certifi.where(),
                         server_api=ServerApi("1")
                         )
    db = client['airline']
    collection = db['schedules']

    ops = [
        UpdateOne(
            {'flightNo': e['flightNo'], 'depDate': e['depDate']},
            {'$setOnInsert': e},
            upsert=True
        )
        for e in entries
    ]
    collection.delete_many({})
    print("Old schedules cleared")

    result = collection.bulk_write(ops)

    print(f"Inserted {result.upserted_count} new schedules, {result.matched_count} already existed")

if __name__ == '__main__':
    main(datestart='2026-05-25', dayspan=60)
