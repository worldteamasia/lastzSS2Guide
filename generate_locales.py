import os
import json
import re
import docx

source_dir = "source"
files = [
    "English.docx",
    "ภาษาไทย.docx",
    "中文.docx",
    "日本語.docx",
    "한국어.docx",
    "Tiếng Việt.docx"
]

locale_map = {
    "English.docx": "en",
    "ภาษาไทย.docx": "th",
    "中文.docx": "zh",
    "日本語.docx": "ja",
    "한국어.docx": "ko",
    "Tiếng Việt.docx": "vi"
}

os.makedirs("src/locales", exist_ok=True)

def parse_sections(text):
    # Match headers representing sections 1 through 10, typically digit and closing parenthesis
    # E.g. "1)", "1）"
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

for filename in files:
    filepath = os.path.join(source_dir, filename)
    if os.path.exists(filepath):
        doc = docx.Document(filepath)
        text = "\n".join([para.text for para in doc.paragraphs if para.text.strip() != ""])
        parsed_data = parse_sections(text)
        
        lang_code = locale_map.get(filename, "en")
        with open(f"src/locales/{lang_code}.json", "w", encoding="utf-8") as out:
            json.dump(parsed_data, out, ensure_ascii=False, indent=2)

print("Parsed sections successfully into src/locales/")
