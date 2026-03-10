const https = require('https');
const fs = require('fs');

const options = {
    hostname: 'images.pexels.com',
    path: '/photos/13256038/pexels-photo-13256038.jpeg?auto=compress&cs=tinysrgb&w=3000',
    headers: { 'User-Agent': 'Mozilla/5.0' }
};

https.get(options, (res) => {
    const file = fs.createWriteStream('public/hero-bg.jpg');
    res.pipe(file);
});
