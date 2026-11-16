# Daily JS Lab

Một repo luyện JavaScript nhỏ nhưng có sản phẩm thật: code thuật toán, unit test và nhật ký học hằng ngày. Chạy bằng **Node.js**, không cần cài thư viện.

## Chạy thử

```bash
node --version
npm test
```

## Tạo bài tập cho hôm nay

```bash
npm run day
```

Lệnh trên tạo (nếu chưa có):
- `daily/YYYY-MM-DD.md`: nhật ký học và phần bạn đã hiểu.
- `challenges/YYYY-MM-DD.js`: bài tập trong lộ trình 30 buổi, có mô tả và hàm để bạn hoàn thiện.

Sau đó mở file được tạo, tự giải bài, ghi lại điều đã học, chạy `npm test` và **chỉ commit những thay đổi thực sự**.

## Nội dung hiện có

- `src/array-utils.js`: 4 hàm xử lý mảng đã triển khai.
- `tests/array-utils.test.js`: các unit test cho từng hàm.
- `docs/30-day-plan.md`: 30 ý tưởng luyện JS/React, có thể thay đổi theo tiến độ.
- `daily/2026-11-16.md`: ghi chú khởi tạo.

## Quy trình Git mỗi ngày

```bash
npm run day
# Hoàn thành một bài hoặc cải tiến + test
npm test
git status
git add .
git commit -m "feat: solve today's JavaScript exercise"
git push
```

> Contribution trên GitHub dựa vào commit hợp lệ, không phải cứ push là thêm một ô. Nếu repo private, cần bật **Profile → Contribution settings → Private contributions**. Email tác giả commit phải liên kết GitHub và commit cần nằm trên nhánh mặc định (`main`).
