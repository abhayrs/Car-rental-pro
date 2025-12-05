import pymongo
import certifi

try:
    client = pymongo.MongoClient(
        "mongodb+srv://Abhay1234:29x5wNfFF9CKkPkx@cluster0.q0dvfvz.mongodb.net/?appName=Cluster0",
        tlsCAFile=certifi.where()
    )
    client.drop_database('car_rental_db')
    print("Database 'car_rental_db' dropped successfully.")
except Exception as e:
    print(f"Error dropping database: {e}")
