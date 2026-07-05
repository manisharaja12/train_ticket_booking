import { searchTrains, cities } from './trainService.js';

// Test the search function
const testSearch = async () => {
  console.log('Available cities:', cities);
  
  // Test 1: Search New Delhi to Mumbai
  console.log('\n=== Test 1: New Delhi to Mumbai ===');
  const result1 = await searchTrains('New Delhi', 'Mumbai', '2024-12-20');
  console.log('Results:', result1);
  
  // Test 2: Search Mumbai to New Delhi
  console.log('\n=== Test 2: Mumbai to New Delhi ===');
  const result2 = await searchTrains('Mumbai', 'New Delhi', '2024-12-20');
  console.log('Results:', result2);
  
  // Test 3: Search with wrong cities
  console.log('\n=== Test 3: Wrong cities ===');
  const result3 = await searchTrains('Wrong City', 'Another Wrong', '2024-12-20');
  console.log('Results:', result3);
};

testSearch();