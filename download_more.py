import urllib.request
import os

# Try ALL the Instagram images to find the mirror selfie
urls_from_instagram = [
    "https://instagram.fbbi5-2.fna.fbcdn.net/v/t51.2885-15/630486947_1478987293654557_6468248096819337022_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fbbi5-2.fna.fbcdn.net&_nc_cat=109&_nc_oc=Q6cZ2QFWVv0PmHt57yw-V_c6RR2jFTg_7N5voTYN3huv6zHt1JJFUuUzPkvQF9FzaDVjfabQvHrHzKX5XMceLKJdjZuc&_nc_ohc=Fq1SxyMeb6kQ7kNvwEq5qsC&_nc_gid=fWyi4vIDeQ4eLXXjVvy4sw&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Afs6FO_ZGVfXxOmrZEAPFzmQtPZJ6HU2yMFhLSI41iMWuw&oe=698E945C&_nc_sid=8b3546",
    "https://instagram.fbbi5-1.fna.fbcdn.net/v/t51.2885-15/629449604_792527393120116_996734045641940100_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fbbi5-1.fna.fbcdn.net&_nc_cat=104&_nc_oc=Q6cZ2QFWVv0PmHt57yw-V_c6RR2jFTg_7N5voTYN3huv6zHt1JJFUuUzPkvQF9FzaDVjfabQvHrHzKX5XMceLKJdjZuc&_nc_ohc=iDJH_Pvjw1IQ7kNvwErpGEB&_nc_gid=fWyi4vIDeQ4eLXXjVvy4sw&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AftQoUV9q1tmZLoo4OeK6rPFM-CltnhJZ27xKLrZX3GJrA&oe=698E97D5&_nc_sid=8b3546",
]

public_dir = "public"
count = 4

for i, url in enumerate(urls_from_instagram):
    try:
        filename = f"sonu-ig-{count+i}.jpg"
        filepath = os.path.join(public_dir, filename)
        print(f"Downloading {filename}...")
        urllib.request.urlretrieve(url, filepath)
        file_size = os.path.getsize(filepath)
        print(f"✓ Saved to {filepath} ({file_size} bytes)")
    except Exception as e:
        print(f"✗ Failed: {e}")

print("\nCheck the images in public folder - one might be the mirror selfie!")
