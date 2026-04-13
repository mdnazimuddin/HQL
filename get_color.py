
import sys
import struct

def get_dominant_color(image_path):
    try:
        from PIL import Image
        from collections import Counter
        
        img = Image.open(image_path)
        img = img.convert("RGB")
        img = img.resize((50, 50))  # Resize for speed
        
        pixels = list(img.getdata())
        # Filter out white/near-white and black/near-black pixels
        pixels = [p for p in pixels if not (p[0] > 240 and p[1] > 240 and p[2] > 240) and not (p[0] < 15 and p[1] < 15 and p[2] < 15)]
        
        if not pixels:
            return "#b56300" # Fallback if image is empty or all white/black

        counts = Counter(pixels)
        most_common = counts.most_common(1)[0][0]
        
        return '#{:02x}{:02x}{:02x}'.format(most_common[0], most_common[1], most_common[2])
    except ImportError:
        return "PIL_NOT_INSTALLED"
    except Exception as e:
        return str(e)

print(get_dominant_color('d:/Full Stack/HQL/public/logo.png'))
