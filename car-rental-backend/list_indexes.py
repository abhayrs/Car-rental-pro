import pymongo
import certifi

# Connection string from settings.py
client = pymongo.MongoClient(
    'mongodb+srv://Abhay1234:29x5wNfFF9CKkPkx@cluster0.q0dvfvz.mongodb.net/?appName=Cluster0',
    tlsCAFile=certifi.where()
)
db = client['car_rental_db']
collection = db['reviews']

print("Current indexes:")
for index in collection.list_indexes():
    print(index)
