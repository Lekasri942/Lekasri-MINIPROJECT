// Native global fetch is used (Node.js v24+)

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('--- STARTING API VERIFICATION TESTS ---');
  try {
    // 1. Test Base URL Connection
    console.log('Testing connection to backend API...');
    const rootRes = await fetch('http://localhost:5000/');
    const rootData = await rootRes.json();
    console.log('✓ Base endpoint responded:', rootData);

    // 2. Test Legal Info retrieval
    console.log('\nTesting Legal Information fetch...');
    const legalRes = await fetch(`${BASE_URL}/legal`);
    const legalData = await legalRes.json();
    console.log(`✓ Retreived ${legalData.length} legal documents`);
    if (legalData.length > 0) {
      console.log('  First article sample:', {
        category: legalData[0].category,
        title: legalData[0].title,
        availableLanguages: legalData[0].availableLanguages
      });
    }

    // 3. Test Assistant Keyword Matching
    console.log('\nTesting Chatbot assistant endpoint (English/Women Rights keyword)...');
    const askRes = await fetch(`${BASE_URL}/assistant/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'What are my rights regarding domestic violence in the house?',
        language: 'en'
      })
    });
    const askData = await askRes.json();
    console.log('✓ Assistant response received:');
    console.log('  Matched category:', askData.category);
    console.log('  Response snippet:', askData.response.substring(0, 150) + '...');

    // 4. Test Assistant Translation Match
    console.log('\nTesting Chatbot assistant endpoint (Tamil/Labour Rights keyword)...');
    const askTaRes = await fetch(`${BASE_URL}/assistant/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'what is my wage and labor time?',
        language: 'ta'
      })
    });
    const askTaData = await askTaRes.json();
    console.log('✓ Assistant response in Tamil received:');
    console.log('  Matched category:', askTaData.category);
    console.log('  Tamil snippet:', askTaData.response.substring(0, 150) + '...');

    // 5. Test Feedback Submission
    console.log('\nTesting Feedback API...');
    const feedbackRes = await fetch(`${BASE_URL}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rating: 5,
        comments: 'Excellent testing run! Clean and responsive API.'
      })
    });
    const feedbackData = await feedbackRes.json();
    console.log('✓ Feedback response:', feedbackData.message);

    console.log('\n--- ALL LOCAL API TESTS COMPLETED SUCCESSFULLY ---');
  } catch (error) {
    console.error('\n✗ Test failed due to error:', error.message);
    console.log('Ensure the backend server is running at http://localhost:5000 and MongoDB is active.');
  }
}

// Introduce brief delay to ensure module safety
setTimeout(runTests, 1000);
