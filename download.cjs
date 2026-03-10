const https = require('https');
const fs = require('fs');

const options = {
  hostname: 'images.unsplash.com',
  path: '/photo-1593111774240-d529f12cb416?auto=format&fit=crop&w=2670&q=80',
  headers: { 'User-Agent': 'Mozilla/5.0' }
};

https.get(options, (res) => {
  if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
    https.get(res.headers.location, (redirectRes) => {
      const file = fs.createWriteStream('public/hero-bg.jpg');
      redirectRes.pipe(file);
    });
  } else {
    const file = fs.createWriteStream('public/hero-bg.jpg');
    res.pipe(file);
  }
});
