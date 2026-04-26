const http = require('http');
const fs = require('fs');

const countries = ['US', 'GB', 'RU', 'JP', 'DE', 'IT', 'FR', 'CA', 'KR', 'BR', 'CN', 'UA', 'ES', 'TW', 'TR', 'NL', 'PL', 'MX', 'TH', 'CO'];
let db = {};

function fetchPage(cc, page) {
    return new Promise((resolve) => {
        const options = {
            hostname: 'www.insecam.org',
            port: 80,
            path: `/en/bycountry/${cc}/?page=${page}`,
            method: 'GET',
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5',
                'Connection': 'keep-alive',
                'Upgrade-Insecure-Requests': '1',
                'Cache-Control': 'max-age=0'
            }
        };

        const req = http.get(options, (res) => {
            if (res.statusCode !== 200) {
                // If cloudflare or block, just resolve empty
                resolve([]);
                return;
            }
            let raw = '';
            res.on('data', c => raw += c);
            res.on('end', () => {
                let cams = [];
                const regex = /<img src="([^"]+)"/g;
                let match;
                while((match = regex.exec(raw)) !== null) {
                    if (match[1].startsWith('http')) {
                        cams.push({
                            stream: match[1],
                            title: `CCTV FEED - NODE ${Math.floor(Math.random() * 9999)}`
                        });
                    }
                }
                resolve(cams);
            });
        });
        req.setTimeout(8000, () => {
            req.abort();
            resolve([]);
        });
        req.on('error', () => resolve([]));
    });
}

async function run() {
    for (const cc of countries) {
        process.stdout.write(`Fetching ${cc}... `);
        db[cc] = [];
        let page = 1;
        while(db[cc].length < 60 && page <= 6) {
            const cams = await fetchPage(cc, page);
            if (cams.length === 0) {
                console.log('Blocked/Empty');
                break;
            }
            
            for(const cam of cams) {
                if (db[cc].length < 60 && !db[cc].find(c => c.stream === cam.stream)) {
                    db[cc].push(cam);
                }
            }
            page++;
        }
        console.log(`Found ${db[cc].length} cameras`);
    }
    
    fs.writeFileSync('./src/data/real_cams.json', JSON.stringify(db, null, 2));
    console.log('Done! Wrote real_cams.json');
}

run();
