import http from 'k6/http';
import { sleep, check, group } from 'k6';

// -------------------
// Load Test Config
// -------------------

export const options = 

{
  stages: 
  
  [

    { duration: '60s', target: 500 }, // 500 Concurrent Users

  ],

  thresholds: 
  
  {

    http_req_duration: ['p(95)<30000'],
    http_req_failed: ['rate<0.05'],

  },

};

// -------------------
// Test Data
// -------------------

const routes = 

[

  { from: 'dhaka', to: 'coxs-bazar' },
  { from: 'dhaka', to: 'sylhet' },
  { from: 'dhaka', to: 'chittagong' },
  { from: 'dhaka', to: 'barishal' },
  { from: 'dhaka', to: 'syedpur' },
  { from: 'syedpur', to: 'dhaka' },
  { from: 'barishal', to: 'dhaka' },
  { from: 'chittagong', to: 'dhaka' },
  { from: 'sylhet', to: 'dhaka' },
  { from: 'coxs-bazar', to: 'dhaka' },

];

const dates = 

[
  '2026-03-03',
  '2026-03-04',
  '2026-03-05',
  '2026-03-06',
  '2026-03-07',
  '2026-03-08',
  '2026-03-09',
  '2026-03-10',
  '2026-03-11',
  '2026-03-12',

];

// -------------------
// Helpers
// -------------------

function randomItem(arr) 

{

  return arr[Math.floor(Math.random() * arr.length)];

}

const BASE_URL = 'https://bdtickets.com';

const HEADERS = 

{

  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/121 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml',
  'Accept-Language': 'en-US,en;q=0.9',
  Connection: 'keep-alive',

};

// -------------------
// Main Test
// -------------------

export default function () 

{

  // Each User Selects One Route & One Date

  const route = randomItem(routes);
  const journeyDate = randomItem(dates);

  // Home Page

  group('1. Home Page', () => {

    const home = http.get(`${BASE_URL}/`, {

      headers: HEADERS,
      timeout: '45s',

    });

    check(home, {
      
      'Home page loaded (200)': (r) => r.status === 200,

    });

  });

  sleep(Math.random() * 2 + 1);

  // Search Result (Route + Date)

  group('2. Search Result', () => {

    const searchSlug = `${route.from}-to-${route.to}`;
    const searchUrl =
      `${BASE_URL}/bus/search/${searchSlug}?journeyDate=${journeyDate}`;

    const search = http.get(searchUrl, {

      headers: { ...HEADERS, Referer: BASE_URL },
      timeout: '45s',

    });

    check(search, {

      'Search result loaded (200)': (r) => r.status === 200,

    });

  });

  sleep(Math.random() * 2 + 1);

  // Seat Selection Page

  group('3. Seat Selection Page', () => {

    const seatUrl =
      `${BASE_URL}/bus/seat-selection?journeyDate=${journeyDate}&apiProvider=BUSBD`;

    const seat = http.get(seatUrl, {

      headers: HEADERS,
      timeout: '45s',

    });

    check(seat, {

      'Seat selection loaded (200)': (r) => r.status === 200,

    });

  });

  sleep(Math.random() * 2 + 1);

}