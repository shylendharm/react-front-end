// test-api.js - A simple test script to verify API endpoints

const axios = require('axios');

const API_BASE_URL = 'http://localhost:3002';

async function testSignup() {
  console.log('Testing Signup endpoint...');
  
  try {
    const response = await axios.post(`${API_BASE_URL}/signup`, {
      name: 'Test User',
      email: `test${Date.now()}@example.com`, // Use timestamp to ensure unique email
      password: 'password123'
    });
    
    console.log('Signup Response:', response.data);
    return response.data;
  } catch (error) {
    if (error.response) {
      console.log('Signup Error:', error.response.data);
    } else {
      console.log('Signup Network Error:', error.message);
    }
    return null;
  }
}

async function testLogin() {
  console.log('\nTesting Login endpoint...');
  
  try {
    const response = await axios.post(`${API_BASE_URL}/login`, {
      email: 'test@example.com', // Use an existing test account
      password: 'password123'
    });
    
    console.log('Login Response:', response.data);
    return response.data;
  } catch (error) {
    if (error.response) {
      console.log('Login Error:', error.response.data);
    } else {
      console.log('Login Network Error:', error.message);
    }
    return null;
  }
}

// Run tests
async function runTests() {
  console.log('Starting API tests...\n');
  
  // Wait for user to confirm backend is running
  console.log('Please ensure your backend server is running on http://localhost:3002');
  console.log('Press Ctrl+C to cancel if backend is not running.\n');
  
  // Add a delay to allow time to read the message
  await new Promise(resolve => setTimeout(resolve, 3000));
  
  await testSignup();
  await testLogin();
  
  console.log('\nAPI tests completed.');
}

runTests().catch(console.error);