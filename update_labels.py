import json
import os

# Fuel card labels translations
fuel_labels = {
    "th": {
        "fuelMonWed": "จันทร์ / พุธ",
        "fuelUnits": "หน่วย/วัน",
        "fuelRequirement": "ต้องเตรียม",
        "fuelFirstWeeks": "ใช้ 2 สัปดาห์แรก"
    },
    "en": {
        "fuelMonWed": "Mon / Wed",
        "fuelUnits": "units/day",
        "fuelRequirement": "Requirement",
        "fuelFirstWeeks": "First 2 weeks"
    },
    "zh": {
        "fuelMonWed": "周一 / 周三",
        "fuelUnits": "单位/天",
        "fuelRequirement": "需要准备",
        "fuelFirstWeeks": "首2周使用"
    },
    "ja": {
        "fuelMonWed": "月曜 / 水曜",
        "fuelUnits": "ユニット/日",
        "fuelRequirement": "必要準備量",
        "fuelFirstWeeks": "最初の2週間"
    },
    "ko": {
        "fuelMonWed": "월요일 / 수요일",
        "fuelUnits": "단위/일",
        "fuelRequirement": "필요 준비량",
        "fuelFirstWeeks": "첫 2주 사용"
    },
    "vi": {
        "fuelMonWed": "Thứ Hai / Thứ Tư",
        "fuelUnits": "đơn vị/ngày",
        "fuelRequirement": "Cần chuẩn bị",
        "fuelFirstWeeks": "2 tuần đầu"
    }
}

# Ice cave open days infographic labels
ice_cave_days = {
    "th": {
        "iceCaveDays": ["จันทร์", "พุธ", "ศุกร์"]
    },
    "en": {
        "iceCaveDays": ["Mon", "Wed", "Fri"]
    },
    "zh": {
        "iceCaveDays": ["周一", "周三", "周五"]
    },
    "ja": {
        "iceCaveDays": ["月曜", "水曜", "金曜"]
    },
    "ko": {
        "iceCaveDays": ["월요일", "수요일", "금요일"]
    },
    "vi": {
        "iceCaveDays": ["Thứ Hai", "Thứ Tư", "Thứ Sáu"]
    }
}

for lang in ["th", "en", "zh", "ja", "ko", "vi"]:
    filepath = f"src/locales/{lang}.json"
    if os.path.exists(filepath):
        with open(filepath, "r", encoding="utf-8") as f:
            data = json.load(f)

        data.update(fuel_labels[lang])
        data.update(ice_cave_days[lang])

        with open(filepath, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

print("Updated all locale files with fuel labels and ice cave days.")
