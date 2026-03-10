import urllib.request
url = "https://images.pexels.com/photos/13256038/pexels-photo-13256038.jpeg"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
with urllib.request.urlopen(req) as response, open('public/hero-bg.jpg', 'wb') as out_file:
    data = response.read()
    out_file.write(data)
