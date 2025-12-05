import requests
import json
import uuid

BASE_URL = "http://127.0.0.1:8000/api"

def test_auth():
    # Generate a unique email to avoid conflicts
    random_id = str(uuid.uuid4())[:8]
    email = f"test_{random_id}@example.com"
    password = "TestPassword123!"
    
    print(f"Testing with email: {email}")
    
    # 1. Test Registration
    print("\n1. Testing Registration...")
    register_url = f"{BASE_URL}/auth/register"
    register_data = {
        "email": email,
        "username": email,  # Using email as username
        "password": password,
        "password_confirm": password,
        "first_name": "Test",
        "last_name": "User",
        "phone_number": "1234567890"
    }
    
    try:
        response = requests.post(register_url, json=register_data)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 201:
            print("✅ Registration Successful")
        else:
            print("❌ Registration Failed")
            return
            
    except Exception as e:
        print(f"❌ Registration Error: {e}")
        return

    # 2. Test Login
    print("\n2. Testing Login...")
    login_url = f"{BASE_URL}/auth/login"
    login_data = {
        "email": email,
        "password": password
    }
    
    try:
        response = requests.post(login_url, json=login_data)
        print(f"Status Code: {response.status_code}")
        # Truncate token for display
        resp_json = response.json()
        if 'access' in resp_json:
            resp_json['access'] = resp_json['access'][:20] + "..."
        if 'refresh' in resp_json:
            resp_json['refresh'] = resp_json['refresh'][:20] + "..."
            
        print(f"Response: {json.dumps(resp_json, indent=2)}")
        
        if response.status_code == 200:
            print("✅ Login Successful")
            print("✅ Database Connection Verified (Read/Write)")
        else:
            print("❌ Login Failed")
            
    except Exception as e:
        print(f"❌ Login Error: {e}")

if __name__ == "__main__":
    test_auth()
