import urllib.request
import os

# Try different Instagram images - looking for portraits
urls = [
    ("https://instagram.fbbi5-1.fna.fbcdn.net/v/t51.2885-15/626719314_18073164515574742_2464442357805556187_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&_nc_ht=instagram.fbbi5-1.fna.fbcdn.net&_nc_cat=110&_nc_oc=Q6cZ2QFWVv0PmHt57yw-V_c6RR2jFTg_7N5voTYN3huv6zHt1JJFUuUzPkvQF9FzaDVjfabQvHrHzKX5XMceLKJdjZuc&_nc_ohc=VkE2D-PD8h0Q7kNvwGczUP5&_nc_gid=fWyi4vIDeQ4eLXXjVvy4sw&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfsNegEajnS0R3RlIwxJug7HnWOcCfZ4o3mChP5EyLchcg&oe=698EABF7&_nc_sid=8b3546", "sonu-logo.jpg"),
    ("https://instagram.fbbi5-1.fna.fbcdn.net/v/t51.2885-15/626412160_18072944312574742_6846179025749652782_n.jpg?stp=dst-jpg_e35_p1080x1080_sh0.08_tt6&_nc_ht=instagram.fbbi5-1.fna.fbcdn.net&_nc_cat=110&_nc_oc=Q6cZ2QFWVv0PmHt57yw-V_c6RR2jFTg_7N5voTYN3huv6zHt1JJFUuUzPkvQF9FzaDVjfabQvHrHzKX5XMceLKJdjZuc&_nc_ohc=XHIzR3XmWB0Q7kNvwE8nlYD&_nc_gid=fWyi4vIDeQ4eLXXjVvy4sw&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Afs_ZopQk_AI0X_Wydsjyu-Ea1GPRz6ZSWss6eP4b-vtyw&oe=698E952B&_nc_sid=8b3546", "sonu-profile2.jpg"),
    ("https://instagram.fbbi5-2.fna.fbcdn.net/v/t51.2885-15/625879193_894963849801973_206754453542071229_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fbbi5-2.fna.fbcdn.net&_nc_cat=101&_nc_oc=Q6cZ2QFWVv0PmHt57yw-V_c6RR2jFTg_7N5voTYN3huv6zHt1JJFUuUzPkvQF9FzaDVjfabQvHrHzKX5XMceLKJdjZuc&_nc_ohc=liIviYXtfnIQ7kNvwFR39af&_nc_gid=fWyi4vIDeQ4eLXXjVvy4sw&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AfvAuzFassOVN28RDseSP9rSPYUWvBXxbrM5KrC6TX84mA&oe=698E973F&_nc_sid=8b3546", "sonu-about2.jpg"),
    ("https://instagram.fbbi5-1.fna.fbcdn.net/v/t51.2885-15/491424208_1032229042168376_6423949018438398330_n.jpg?stp=dst-jpg_e15_tt6&_nc_ht=instagram.fbbi5-1.fna.fbcdn.net&_nc_cat=108&_nc_oc=Q6cZ2QFWVv0PmHt57yw-V_c6RR2jFTg_7N5voTYN3huv6zHt1JJFUuUzPkvQF9FzaDVjfabQvHrHzKX5XMceLKJdjZuc&_nc_ohc=OQd98OA3NHoQ7kNvwEn4Zn0&_nc_gid=fWyi4vIDeQ4eLXXjVvy4sw&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_AftDEaBzy--Z1N3AF6ESCiabJuDsseoFmulPZk-g5_aUjw&_nc_sid=8b3546", "sonu-about3.jpg"),
]

public_dir = "public"
if not os.path.exists(public_dir):
    os.makedirs(public_dir)

for url, filename in urls:
    try:
        filepath = os.path.join(public_dir, filename)
        print(f"Downloading {filename}...")
        urllib.request.urlretrieve(url, filepath)
        file_size = os.path.getsize(filepath)
        print(f"✓ Saved to {filepath} ({file_size} bytes)")
    except Exception as e:
        print(f"✗ Failed to download {filename}: {e}")

print("\n✓ Done! Try these different photos")
