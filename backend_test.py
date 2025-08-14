#!/usr/bin/env python3
"""
Backend API Testing Suite for Island of Health Wellness Website
Tests FastAPI server endpoints, MongoDB integration, and CORS configuration
"""

import requests
import json
import time
import sys
from datetime import datetime
from typing import Dict, Any
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get backend URL from frontend environment
BACKEND_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://health-retreat.preview.emergentagent.com')
API_BASE_URL = f"{BACKEND_URL}/api"

class BackendTester:
    def __init__(self):
        self.results = {
            'total_tests': 0,
            'passed': 0,
            'failed': 0,
            'errors': []
        }
        self.session = requests.Session()
        # Set reasonable timeout
        self.session.timeout = 30
        
    def log_result(self, test_name: str, success: bool, message: str = "", details: Any = None):
        """Log test result"""
        self.results['total_tests'] += 1
        if success:
            self.results['passed'] += 1
            print(f"✅ {test_name}: PASSED")
            if message:
                print(f"   {message}")
        else:
            self.results['failed'] += 1
            error_info = {
                'test': test_name,
                'message': message,
                'details': details
            }
            self.results['errors'].append(error_info)
            print(f"❌ {test_name}: FAILED")
            print(f"   {message}")
            if details:
                print(f"   Details: {details}")
        print()

    def test_server_health(self):
        """Test basic server health check"""
        try:
            response = self.session.get(f"{API_BASE_URL}/")
            
            if response.status_code == 200:
                data = response.json()
                if data.get('message') == 'Hello World':
                    self.log_result("Server Health Check", True, 
                                  f"Server responding correctly at {API_BASE_URL}")
                    return True
                else:
                    self.log_result("Server Health Check", False, 
                                  f"Unexpected response: {data}")
                    return False
            else:
                self.log_result("Server Health Check", False, 
                              f"HTTP {response.status_code}: {response.text}")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_result("Server Health Check", False, 
                          f"Connection error: {str(e)}")
            return False

    def test_cors_configuration(self):
        """Test CORS headers"""
        try:
            # Test preflight request
            headers = {
                'Origin': 'https://health-retreat.preview.emergentagent.com',
                'Access-Control-Request-Method': 'POST',
                'Access-Control-Request-Headers': 'Content-Type'
            }
            
            response = self.session.options(f"{API_BASE_URL}/status", headers=headers)
            
            cors_headers = {
                'Access-Control-Allow-Origin': response.headers.get('Access-Control-Allow-Origin'),
                'Access-Control-Allow-Methods': response.headers.get('Access-Control-Allow-Methods'),
                'Access-Control-Allow-Headers': response.headers.get('Access-Control-Allow-Headers')
            }
            
            if cors_headers['Access-Control-Allow-Origin']:
                self.log_result("CORS Configuration", True, 
                              f"CORS headers present: {cors_headers}")
                return True
            else:
                self.log_result("CORS Configuration", False, 
                              "Missing CORS headers")
                return False
                
        except requests.exceptions.RequestException as e:
            self.log_result("CORS Configuration", False, 
                          f"CORS test failed: {str(e)}")
            return False

    def test_create_status_check(self):
        """Test POST /api/status endpoint"""
        try:
            test_data = {
                "client_name": "Island Health Test Client"
            }
            
            response = self.session.post(
                f"{API_BASE_URL}/status",
                json=test_data,
                headers={'Content-Type': 'application/json'}
            )
            
            if response.status_code == 200:
                data = response.json()
                required_fields = ['id', 'client_name', 'timestamp']
                
                if all(field in data for field in required_fields):
                    if data['client_name'] == test_data['client_name']:
                        self.log_result("Create Status Check", True, 
                                      f"Status check created successfully: {data['id']}")
                        return data
                    else:
                        self.log_result("Create Status Check", False, 
                                      "Client name mismatch in response")
                        return None
                else:
                    missing_fields = [f for f in required_fields if f not in data]
                    self.log_result("Create Status Check", False, 
                                  f"Missing required fields: {missing_fields}")
                    return None
            else:
                self.log_result("Create Status Check", False, 
                              f"HTTP {response.status_code}: {response.text}")
                return None
                
        except requests.exceptions.RequestException as e:
            self.log_result("Create Status Check", False, 
                          f"Request failed: {str(e)}")
            return None
        except json.JSONDecodeError as e:
            self.log_result("Create Status Check", False, 
                          f"Invalid JSON response: {str(e)}")
            return None

    def test_get_status_checks(self):
        """Test GET /api/status endpoint"""
        try:
            response = self.session.get(f"{API_BASE_URL}/status")
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    self.log_result("Get Status Checks", True, 
                                  f"Retrieved {len(data)} status checks")
                    return data
                else:
                    self.log_result("Get Status Checks", False, 
                                  "Response is not a list")
                    return None
            else:
                self.log_result("Get Status Checks", False, 
                              f"HTTP {response.status_code}: {response.text}")
                return None
                
        except requests.exceptions.RequestException as e:
            self.log_result("Get Status Checks", False, 
                          f"Request failed: {str(e)}")
            return None
        except json.JSONDecodeError as e:
            self.log_result("Get Status Checks", False, 
                          f"Invalid JSON response: {str(e)}")
            return None

    def test_data_persistence(self):
        """Test that data persists between requests"""
        try:
            # Create a unique status check
            unique_name = f"Persistence Test {datetime.now().isoformat()}"
            test_data = {"client_name": unique_name}
            
            # Create the status check
            create_response = self.session.post(
                f"{API_BASE_URL}/status",
                json=test_data,
                headers={'Content-Type': 'application/json'}
            )
            
            if create_response.status_code != 200:
                self.log_result("Data Persistence", False, 
                              "Failed to create test data")
                return False
            
            created_data = create_response.json()
            created_id = created_data['id']
            
            # Wait a moment
            time.sleep(1)
            
            # Retrieve all status checks
            get_response = self.session.get(f"{API_BASE_URL}/status")
            
            if get_response.status_code != 200:
                self.log_result("Data Persistence", False, 
                              "Failed to retrieve status checks")
                return False
            
            all_checks = get_response.json()
            
            # Look for our created item
            found_item = None
            for item in all_checks:
                if item.get('id') == created_id:
                    found_item = item
                    break
            
            if found_item and found_item['client_name'] == unique_name:
                self.log_result("Data Persistence", True, 
                              f"Data persisted correctly: {created_id}")
                return True
            else:
                self.log_result("Data Persistence", False, 
                              "Created data not found in subsequent request")
                return False
                
        except Exception as e:
            self.log_result("Data Persistence", False, 
                          f"Test failed with error: {str(e)}")
            return False

    def test_error_handling(self):
        """Test API error handling"""
        try:
            # Test invalid JSON
            response = self.session.post(
                f"{API_BASE_URL}/status",
                data="invalid json",
                headers={'Content-Type': 'application/json'}
            )
            
            if response.status_code in [400, 422]:  # Bad Request or Unprocessable Entity
                self.log_result("Error Handling - Invalid JSON", True, 
                              f"Properly handled invalid JSON with status {response.status_code}")
            else:
                self.log_result("Error Handling - Invalid JSON", False, 
                              f"Unexpected status code {response.status_code} for invalid JSON")
            
            # Test missing required field
            response = self.session.post(
                f"{API_BASE_URL}/status",
                json={},  # Missing client_name
                headers={'Content-Type': 'application/json'}
            )
            
            if response.status_code in [400, 422]:
                self.log_result("Error Handling - Missing Field", True, 
                              f"Properly handled missing field with status {response.status_code}")
            else:
                self.log_result("Error Handling - Missing Field", False, 
                              f"Unexpected status code {response.status_code} for missing field")
                
        except requests.exceptions.RequestException as e:
            self.log_result("Error Handling", False, 
                          f"Error handling test failed: {str(e)}")

    def test_response_times(self):
        """Test API response times"""
        try:
            start_time = time.time()
            response = self.session.get(f"{API_BASE_URL}/")
            end_time = time.time()
            
            response_time = (end_time - start_time) * 1000  # Convert to milliseconds
            
            if response.status_code == 200:
                if response_time < 5000:  # Less than 5 seconds
                    self.log_result("Response Time", True, 
                                  f"Good response time: {response_time:.2f}ms")
                else:
                    self.log_result("Response Time", False, 
                                  f"Slow response time: {response_time:.2f}ms")
            else:
                self.log_result("Response Time", False, 
                              f"Server not responding properly")
                
        except requests.exceptions.RequestException as e:
            self.log_result("Response Time", False, 
                          f"Response time test failed: {str(e)}")

    def run_all_tests(self):
        """Run all backend tests"""
        print("=" * 60)
        print("ISLAND OF HEALTH - BACKEND API TESTING SUITE")
        print("=" * 60)
        print(f"Testing API at: {API_BASE_URL}")
        print()
        
        # Test server health first
        if not self.test_server_health():
            print("❌ Server is not responding. Stopping tests.")
            return self.results
        
        # Run all other tests
        self.test_cors_configuration()
        self.test_create_status_check()
        self.test_get_status_checks()
        self.test_data_persistence()
        self.test_error_handling()
        self.test_response_times()
        
        # Print summary
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        print(f"Total Tests: {self.results['total_tests']}")
        print(f"Passed: {self.results['passed']}")
        print(f"Failed: {self.results['failed']}")
        
        if self.results['failed'] > 0:
            print("\nFAILED TESTS:")
            for error in self.results['errors']:
                print(f"- {error['test']}: {error['message']}")
        
        success_rate = (self.results['passed'] / self.results['total_tests']) * 100
        print(f"\nSuccess Rate: {success_rate:.1f}%")
        
        return self.results

if __name__ == "__main__":
    tester = BackendTester()
    results = tester.run_all_tests()
    
    # Exit with appropriate code
    sys.exit(0 if results['failed'] == 0 else 1)