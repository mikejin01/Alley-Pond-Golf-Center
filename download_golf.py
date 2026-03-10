import urllib.request
url = "https://images.unsplash.com/photo-1593111774240-d529f12cb416?auto=format&fit=crop&w=2670&q=80"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'})
with urllib.request.urlopen(req) as response, open('public/hero-bg.jpg', 'wb') as out_file:
    data = response.read()
    out_file.write(data)
