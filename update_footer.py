import json
import os

footer_texts = {
  "th": "ทำด้วยใจโดย Jah Choey สำหรับสมาชิกกิลด์และเพื่อน ๆ ทุกคน",
  "en": "Made with love by Jah Choey for guild members and all friends",
  "zh": "由 Jah Choey 用心制作，献给公会成员及所有朋友",
  "ja": "Jah Choeyが心を込めて制作しました。ギルドメンバーとすべての友人へ",
  "ko": "길드원과 모든 친구들을 위해 Jah Choey가 마음을 담아 제작했습니다",
  "vi": "Được thực hiện bằng tất cả tâm huyết từ Jah Choey dành cho thành viên guild và mọi người bạn"
}

for lang, val in footer_texts.items():
    filepath = f"src/locales/{lang}.json"
    if os.path.exists(filepath):
        with open(filepath, "r", encoding="utf-8") as f:
            data = json.load(f)
        
        data["footerAuth"] = val
        
        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

print("Updated footer text in all locale data.")
