import json
import asyncio
from googletrans import Translator
import os

async def main():
    translator = Translator()
    
    frontend_dir = r"C:\Users\kiran pinninti\Desktop\Cyber-Rakshak\frontend\src\locales"
    en_path = os.path.join(frontend_dir, 'en.json')
    
    with open(en_path, 'r', encoding='utf-8') as f:
        en_data = json.load(f)
        
    languages = {
        'te': 'te', # Telugu
        'hi': 'hi', # Hindi
        'ta': 'ta', # Tamil
        'kn': 'kn', # Kannada
        'ml': 'ml', # Malayalam
        'mr': 'mr', # Marathi
        'bn': 'bn', # Bengali
        'gu': 'gu', # Gujarati
        'pa': 'pa', # Punjabi
        'or': 'or', # Odia
        'as': 'as', # Assamese
        'ur': 'ur', # Urdu
    }

    # Extract all keys to be translated
    keys = list(en_data.keys())
    values = [en_data[k] for k in keys]

    print(f"Translating {len(keys)} keys into {len(languages)} languages...")

    for lang_code, google_code in languages.items():
        print(f"Translating to {lang_code}...")
        
        # Batch translation to avoid rate limits (googletrans handles lists)
        try:
            # We chunk the values if there are too many to avoid URI too long errors
            chunk_size = 50
            translated_values = []
            
            for i in range(0, len(values), chunk_size):
                chunk = values[i:i+chunk_size]
                translations = await translator.translate(chunk, dest=google_code)
                translated_values.extend([t.text for t in translations])
                await asyncio.sleep(1) # Be nice to the API
                
            out_data = {}
            for i, k in enumerate(keys):
                out_data[k] = translated_values[i]
                
            out_path = os.path.join(frontend_dir, f'{lang_code}.json')
            with open(out_path, 'w', encoding='utf-8') as f:
                json.dump(out_data, f, ensure_ascii=False, indent=2)
            
            print(f"Successfully saved {lang_code}.json")
            
        except Exception as e:
            print(f"Error translating to {lang_code}: {e}")

if __name__ == "__main__":
    asyncio.run(main())
