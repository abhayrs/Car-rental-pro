import pymongo
import certifi

# Connection string from settings.py
client = pymongo.MongoClient(
    'mongodb+srv://Abhay1234:29x5wNfFF9CKkPkx@cluster0.q0dvfvz.mongodb.net/?appName=Cluster0',
    tlsCAFile=certifi.where()
)
db = client['car_rental_db']
collection = db['reviews']

indexes_to_drop = [
    'reviews_rating_17e8a4_idx'
]

print("Current indexes:")
for index in collection.list_indexes():
    print(index)

for index_name in indexes_to_drop:
    print(f"Attempting to drop index: {index_name}")
    try:
        collection.drop_index(index_name)
        print(f"Successfully dropped index: {index_name}")
    except pymongo.errors.OperationFailure as e:
        print(f"Error dropping index {index_name}: {e}")
    except Exception as e:
        print(f"An error occurred with {index_name}: {e}")

print("Remaining indexes:")
for index in collection.list_indexes():
    print(index)
