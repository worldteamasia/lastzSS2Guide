import json
import re
import os

with open("extracted_texts.json", "r", encoding="utf-8") as f:
    data = json.load(f)

locale_map = {
    "English.docx": "en",
    "ภาษาไทย.docx": "th",
    "中文.docx": "zh",
    "日本語.docx": "ja",
    "한국어.docx": "ko",
    "Tiếng Việt.docx": "vi"
}

os.makedirs("src/locales", exist_ok=True)

# Helper function to find a section
def parse_sections(text):
    # Regex to find lines starting with optional emojis/spaces followed by a number 1-10 and ) or ）
    # e.g., "🚩 1) " or "👾 2） "
    pattern = re.compile(r'^.*?(\d{1,2})\s*[)）]', re.MULTILINE)
    
    matches = list(pattern.finditer(text))
    
    title = text[:matches[0].start()].strip() if matches else text
    sections = []
    
    for i in range(len(matches)):
        start = matches[i].start()
        end = matches[i+1].start() if i + 1 < len(matches) else len(text)
        sections.append(text[start:end].strip())
        
    return {
        "title": title,
        "sections": sections
    }

for filename, text in data.items():
    lang_code = locale_map.get(filename, "en")
    parsed_data = parse_sections(text)
    
    with open(f"src/locales/{lang_code}.json", "w", encoding="utf-8") as out:
        json.dump(parsed_data, out, ensure_ascii=False, indent=2)

print("Parsed sections successfully into src/locales/")
