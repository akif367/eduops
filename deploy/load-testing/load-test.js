import http from 'k6/http';
import { check, sleep } from 'k6';

// Test Configuration
export const options = {
    stages: [
        { duration: '30s', target: 50 },  // Ramp-up to 50 users
        { duration: '1m', target: 50 },   // Stay at 50 users for 1 min
        { duration: '30s', target: 200 }, // Spike to 200 users
        { duration: '1m', target: 200 },  // Stay at 200 users for 1 min
        { duration: '30s', target: 0 },   // Ramp-down to 0 users
    ],
    thresholds: {
        // 95% of requests must complete within 500ms
        http_req_duration: ['p(95)<500'],
        // Error rate must be less than 1%
        http_req_failed: ['rate<0.01'],
    },
};

const BASE_URL = __ENV.API_URL || 'http://localhost:3000/api/v1';

export default function () {
    // Scenario 1: Student browsing courses
    const coursesRes = http.get(`${BASE_URL}/courses`);
    check(coursesRes, {
        'Courses list status is 200': (r) => r.status === 200,
        'Courses list returned data': (r) => r.json('data').length > 0,
    });

    sleep(1);

    // Scenario 2: Student checking their dashboard
    // Note: In real test, pass a valid generic auth token
    const token = __ENV.TEST_TOKEN || 'dummy_token';
    const headers = { Authorization: `Bearer ${token}` };

    const dashboardRes = http.get(`${BASE_URL}/analytics/student/me`, { headers });
    check(dashboardRes, {
        'Dashboard status is 200/401': (r) => r.status === 200 || r.status === 401,
    });

    sleep(1);
}
