const http = require('http');

const API_BASE_URL = 'http://localhost:5000/api/v1';

async function request(method, path, body = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(`${API_BASE_URL}${path}`);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, body: parsed });
        } catch {
          resolve({ status: res.statusCode, raw: data });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Starting SymptoCare AI Pro API Integration Tests...');
  let testCount = 0;
  let passedCount = 0;

  const assert = (name, condition) => {
    testCount++;
    if (condition) {
      console.log(`✅ TEST PASSED: ${name}`);
      passedCount++;
    } else {
      console.error(`❌ TEST FAILED: ${name}`);
    }
  };

  try {
    // Test 1: Health status check
    const health = await request('GET', '/../../health'); // Escapes api prefix
    assert('Health Check Endpoint returns healthy status', health.status === 200 && health.body.status === 'healthy');

    // Generate unique email to prevent registration duplicates
    const uniqueEmail = `test-user-${Date.now()}@gmail.com`;

    // Test 2: User Onboarding (Patient role)
    const register = await request('POST', '/auth/register', {
      email: uniqueEmail,
      password: 'password123',
      firstName: 'Alice',
      lastName: 'Test',
      phone: '1234567890',
    });
    assert('Registration creates a new user profile', register.status === 201 && register.body.user.email === uniqueEmail);

    // Test 3: Authenticate Login
    const login = await request('POST', '/auth/login', {
      email: uniqueEmail,
      password: 'password123',
    });
    assert('Login verifies password and issues access token', login.status === 200 && !!login.body.accessToken);
    const token = login.body.accessToken;

    // Test 4: Retrieve profile info
    const me = await request('GET', '/auth/me', null, token);
    assert('Protected /me profile endpoint retrieves user record', me.status === 200 && me.body.user.email === uniqueEmail);

    // Test 5: AI Symptom Checker
    const diagnosis = await request('POST', '/ai/symptom-check', {
      symptoms: ['fever', 'cough'],
    }, token);
    assert('Symptom checker calculates condition confidences', diagnosis.status === 200 && diagnosis.body.diagnosis.conditions.length > 0);

    // Test 6: AI Disease Risk Predictor
    const risk = await request('POST', '/ai/predict-risk', {
      age: 45,
      weight: 85,
      height: 170,
      systolicBP: 135,
      diastolicBP: 85,
      symptoms: ['fatigue'],
    }, token);
    assert('Disease risk scoring returns risk categories', risk.status === 200 && !!risk.body.riskResults.overallRiskLevel);

    // Test 7: Book Appointments Slot
    const appointments = await request('GET', '/appointments', null, token);
    assert('Appointments registry lists user slots', appointments.status === 200 && Array.isArray(appointments.body.appointments));

    // Test 8: Notifications center
    const notifications = await request('GET', '/notifications', null, token);
    assert('Notifications center list alerts history', notifications.status === 200 && Array.isArray(notifications.body.notifications));

    console.log(`\n🎉 Tests completed. Summary: ${passedCount}/${testCount} tests passed.`);
  } catch (error) {
    console.error('❌ Server integration connection failed. Is the API listening on port 5000?', error.message);
  }
}

// Run if launched directly
if (require.main === module) {
  runTests();
}
