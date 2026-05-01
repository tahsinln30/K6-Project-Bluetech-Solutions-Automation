import http from 'k6/http';
import { sleep, check } from 'k6';

export let options = {

    stages: 
    
    [
        { 
            duration: '10s', 
            target: 20,
        },    
    ],

    thresholds: 
    
    {
        http_req_duration: ['p(95)<30000'],
        http_req_failed: ['rate<0.05'],
    },
};

export default function () 

{

    const BASE_URL = 'https://busbd.com.bd/';

    const headers = 
    
    {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/121 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Referer': BASE_URL,
        'Connection': 'keep-alive',
    };

    // STEP 1: Open Homepage

    let home = http.get(`${BASE_URL}`, { headers, timeout: '45s' });

    check
    
    (home, 
    
    {
        'home status 200': (r) => r.status === 200,
    }
    
    );

    sleep(Math.random() * 2 + 1);

    // STEP 2: Click Search (Seat Search Page)

    let searchUrl = `${BASE_URL}en_US/seatsearch`;

    let search = http.get(searchUrl, 
    
    { 
        headers: 
        {
            ...headers,
            Referer: BASE_URL,
        }, 

        timeout: '45s' 
    }
    
    );

    check
    
    (search, 
    
    {
        'seat search status 200': (r) => r.status === 200,
    }
    
    );

    sleep(Math.random() * 2 + 1);

    // STEP 3: Seat Selection Page
    
    let seatSelectionUrl = `https://staging-busbd.shyamoliparibahan-bd.com/en_US/seatsearch#`;
    
    let seat = http.get(seatSelectionUrl, 
            
    {
    
    headers: 
            
    {
        ...headers,
        Referer: searchUrl, // Important for Realistic Navigation Flow
    },
            
        timeout: '45s'
    
    }

    );
    
    check(seat, 
            
    {
        'seat selection status 200': (r) => r.status === 200,
    }
    
    );
    
    sleep(Math.random() * 2 + 1);

}