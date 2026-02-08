import requests
import json

url = 'https://www.instagram.com/api/v1/users/web_profile_info/?username=sonnuu_04'
headers = {
    'User-Agent': 'Instagram 76.0.0.0.1.395 Android',
    'x-ig-app-id': '936619743392459'
}

try:
    r = requests.get(url, headers=headers)
    data = r.json()
    
    edges = data.get('data', {}).get('user', {}).get('edge_owner_to_timeline_media', {}).get('edges', [])
    
    image_urls = []
    for i, edge in enumerate(edges[:12]):
        node = edge.get('node', {})
        display_url = node.get('display_url', '')
        if display_url:
            image_urls.append(display_url)
            print(display_url)
    
    # Save to file
    with open('instagram_urls.txt', 'w', encoding='utf-8') as f:
        for url in image_urls:
            f.write(url + '\n')
    
    print(f'\n✓ Saved {len(image_urls)} image URLs to instagram_urls.txt')
    
except Exception as e:
    print(f'Error: {e}')
    import traceback
    traceback.print_exc()
