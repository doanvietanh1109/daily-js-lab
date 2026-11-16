#!/bin/bash
set -euo pipefail

if [ "$(git branch --show-current)" != "main" ]; then
  echo "Loi: hay chuyen sang nhanh main truoc khi chay." >&2
  exit 1
fi
if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Loi: chua ket noi remote origin. Hay push repo lan dau truoc." >&2
  exit 1
fi
EMAIL="$(git config user.email)"
if [ -z "$EMAIL" ]; then
  echo "Loi: chua cau hinh git config user.email." >&2
  exit 1
fi
DAY="$(date +%Y-%m-%d)"
COUNT="$(git log main --since="$DAY 00:00:00" --format='%ae' | grep -Fxc "$EMAIL" || true)"

tasks=(
  'variables|Khai bao let va const; so sanh number voi string'
  'conditions|Viet ham kiem tra so chan va so le'
  'loops|Tinh tong cac so tu 1 den n'
  'functions|Viet ham tinh giai thua'
  'arrays|Tim gia tri lon nhat trong mang'
  'objects|Tao object sinh vien va truy xuat thuoc tinh'
  'map|Dung map de nhan doi cac phan tu trong mang'
  'filter|Dung filter de lay cac so duong'
  'reduce|Dung reduce de tinh tong mang'
  'strings|Dao nguoc chuoi ma khong thay doi chuoi goc'
  'sets|Loai bo phan tu trung lap voi Set'
  'async-await|Mo ta luong xu ly Promise va async await'
  'debugging|Ghi lai mot loi JavaScript va cach sua'
)
mkdir -p "daily/$DAY"
while [ "$COUNT" -lt 13 ]; do
  ITEM="${tasks[$COUNT]}"
  TOPIC="${ITEM%%|*}"
  GOAL="${ITEM#*|}"
  NEXT=$((COUNT + 1))
  FILE="$(printf 'daily/%s/%02d-%s.md' "$DAY" "$NEXT" "$TOPIC")"
  if [ -e "$FILE" ]; then
    echo "Loi: $FILE da ton tai. Khong ghi de noi dung cu." >&2
    exit 1
  fi
  printf '# JavaScript - Bai %02d: %s\n\nNgay: %s\n\n## Bai tap\n%s\n\n## Ghi chu / loi giai\nChua thuc hien.\n' "$NEXT" "$TOPIC" "$DAY" "$GOAL" > "$FILE"
  git add -- "$FILE" scripts/daily-13.sh
  git commit -m "docs: add daily JS task $NEXT - $TOPIC"
  COUNT=$NEXT
done

git push -u origin main
echo "Da tao du 13 commit theo ngay $DAY trong repo nay (neu chua co san)."
