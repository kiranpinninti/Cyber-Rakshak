const fs = require('fs');
const path = require('path');
const { translate } = require('@vitalets/google-translate-api');

async function main() {
  const frontendDir = path.resolve(__dirname, '../frontend/src/locales');
  const enPath = path.join(frontendDir, 'en.json');

  let enData = {};
  try {
    enData = JSON.parse(fs.readFileSync(enPath, 'utf-8'));
  } catch (e) {
    console.error("Failed to read en.json:", e);
    return;
  }

  const languages = {
    'te': 'te', // Telugu
    'hi': 'hi', // Hindi
    'ta': 'ta', // Tamil
    'kn': 'kn', // Kannada
    'ml': 'ml', // Malayalam
    'mr': 'mr', // Marathi
    'bn': 'bn', // Bengali
    'gu': 'gu', // Gujarati
    'pa': 'pa', // Punjabi
    'or': 'or', // Odia
    'as': 'as', // Assamese
    'ur': 'ur', // Urdu
  };

  const keys = Object.keys(enData);
  const values = Object.values(enData);
  
  console.log(`Translating ${keys.length} keys into ${Object.keys(languages).length} languages...`);

  // To reduce overhead and preserve context, we will translate in batches
  // by joining strings with a unique delimiter.
  const delimiter = ' |^^| ';

  for (const [langCode, googleCode] of Object.entries(languages)) {
    console.log(`\nTranslating to ${langCode}...`);
    
    // We will do chunks of 20 to be safe with URL length limits in free API
    const chunkSize = 20;
    const translatedValues = [];

    try {
      for (let i = 0; i < values.length; i += chunkSize) {
        const chunk = values.slice(i, i + chunkSize);
        const textToTranslate = chunk.join(delimiter);
        
        const result = await translate(textToTranslate, { to: googleCode });
        
        const splitResult = result.text.split(delimiter).map(s => s.trim());
        
        // Handle potential issues where translation messes up the delimiter
        if (splitResult.length === chunk.length) {
          translatedValues.push(...splitResult);
        } else {
          // Fallback: translate individually if delimiter broke
          console.log(`  Delimiter broke for chunk ${i}. Falling back to individual translation...`);
          for (const item of chunk) {
            const itemResult = await translate(item, { to: googleCode });
            translatedValues.push(itemResult.text);
            await new Promise(r => setTimeout(r, 200)); // rate limit protection
          }
        }
        await new Promise(r => setTimeout(r, 500)); // rate limit protection
      }

      const outData = {};
      keys.forEach((k, idx) => {
        outData[k] = translatedValues[idx] || enData[k];
      });

      const outPath = path.join(frontendDir, `${langCode}.json`);
      fs.writeFileSync(outPath, JSON.stringify(outData, null, 2), 'utf-8');
      console.log(`Successfully saved ${langCode}.json`);

    } catch (e) {
      console.error(`Error translating to ${langCode}:`, e);
    }
  }
}

main().catch(console.error);
