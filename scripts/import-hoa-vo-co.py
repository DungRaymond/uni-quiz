import csv
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / 'hoa-vo-co-duoc-quiz.csv'
TARGET = ROOT / 'data' / 'hoa-vo-co-bank.json'

with SOURCE.open(encoding='utf-8-sig', newline='') as source:
    rows = list(csv.DictReader(source))

questions = []
seen = set()
for row in rows:
    number = int(row['id'])
    active = row['status'] != 'excluded'
    if number < 1 or number in seen or not row['question'].strip() or not row['explanation'].strip():
        sys.exit(f'Câu {number}: thiếu dữ liệu hoặc trùng ID.')
    seen.add(number)
    question = {
        'id': f'hoa-vo-co-{number:03}',
        'sourceNumber': number,
    }
    if row.get('chapter_id', '').strip() and row.get('chapter_name', '').strip():
        question['chapterId'] = row['chapter_id'].strip()
        question['chapterName'] = row['chapter_name'].strip()
    question.update({
        'prompt': row['question'].strip(),
        'options': [],
        'correctKey': None,
        'explanation': row['explanation'].strip(),
        'active': active,
        'exclusionReason': None if active else 'Tạm ẩn: đề không có phương án đúng.',
    })
    if row['type'] == 'form':
        fields = json.loads(row['input_fields'])
        if not isinstance(fields, list) or not fields:
            sys.exit(f'Câu {number}: thiếu input_fields.')
        for field in fields:
            if field.get('type') not in ('integer', 'number'):
                sys.exit(f'Câu {number}: kiểu field không hợp lệ.')
        question['inputFields'] = fields
    elif row['type'] == 'single_choice':
        question['options'] = [
            {'key': key, 'text': row[f'option_{key.lower()}'].strip()}
            for key in 'ABCD' if row[f'option_{key.lower()}'].strip()
        ]
        question['correctKey'] = row['correct_option'].strip() or None
        if active and question['correctKey'] not in {option['key'] for option in question['options']}:
            sys.exit(f'Câu {number}: thiếu đáp án trắc nghiệm.')
        if row.get('option_explanations'):
            feedback = json.loads(row['option_explanations'])
            incorrect_keys = {option['key'] for option in question['options']} - {question['correctKey']}
            if (not isinstance(feedback, dict) or set(feedback) != incorrect_keys
                    or any(not isinstance(value, str) or not value.strip() for value in feedback.values())):
                sys.exit(f'Câu {number}: thiếu hoặc sai giải thích phương án.')
            question['optionExplanations'] = feedback
    else:
        sys.exit(f"Câu {number}: kiểu câu hỏi không được hỗ trợ: {row['type']}.")
    questions.append(question)

payload = json.dumps(questions, ensure_ascii=False, indent=2) + '\n'
if '--check' in sys.argv:
    if TARGET.read_text(encoding='utf-8') != payload:
        sys.exit('Snapshot Hóa vô cơ chưa khớp CSV.')
else:
    TARGET.write_text(payload, encoding='utf-8', newline='\n')
print(f"{sum(question['active'] for question in questions)}/{len(questions)} câu Hóa vô cơ khả dụng.")
