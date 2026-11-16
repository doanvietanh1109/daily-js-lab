const fs = require('node:fs');
const path = require('node:path');

// Dùng ngày địa phương của máy thay vì UTC để tránh lệch ngày ở Việt Nam.
const now = new Date();
const yyyy = now.getFullYear();
const mm = String(now.getMonth() + 1).padStart(2, '0');
const dd = String(now.getDate()).padStart(2, '0');
const date = `${yyyy}-${mm}-${dd}`;

const tasks = [
  ['Đếm nguyên âm', 'Nhận một chuỗi, trả về số nguyên âm a/e/i/o/u (không phân biệt hoa thường).'],
  ['Kiểm tra palindrome', 'Nhận một chuỗi, bỏ qua dấu cách và hoa thường, kiểm tra đọc xuôi/ngược.'],
  ['Tìm số lớn thứ hai', 'Nhận mảng số, trả về số lớn thứ hai phân biệt hoặc null.'],
  ['Tính tổng bằng reduce', 'Viết hàm tính tổng mảng số bằng Array.reduce().'],
  ['Lọc số nguyên tố', 'Lọc ra các số nguyên tố trong một mảng số nguyên.'],
  ['Đếm từ', 'Đếm tần suất từ trong chuỗi sau khi chuẩn hóa khoảng trắng và hoa thường.'],
  ['Gộp mảng không trùng', 'Gộp hai mảng và giữ một lần xuất hiện cho mỗi phần tử.'],
  ['Binary search', 'Tìm vị trí một số trong mảng đã sắp xếp bằng tìm kiếm nhị phân.'],
  ['Kiểm tra anagram', 'Kiểm tra hai chuỗi có cùng thành phần chữ cái không.'],
  ['FizzBuzz', 'Sinh các giá trị từ 1 đến n theo luật Fizz/Buzz/FizzBuzz.'],
  ['Group by', 'Nhóm danh sách đối tượng theo một khóa được chỉ định.'],
  ['Flatten array', 'Làm phẳng mảng lồng nhau một cấp độ.'],
  ['Đảo từ', 'Đảo thứ tự các từ trong câu, không đảo ký tự trong từng từ.'],
  ['Sắp xếp sản phẩm', 'Sắp xếp danh sách sản phẩm theo giá tăng dần.'],
  ['Tìm phần tử xuất hiện nhiều nhất', 'Tìm giá trị xuất hiện nhiều nhất và trả về số lần xuất hiện.'],
  ['Loại bỏ falsy', 'Lọc các giá trị falsy khỏi mảng bằng filter.'],
  ['Chuyển snake_case', 'Chuyển một chuỗi snake_case thành camelCase.'],
  ['Kiểm tra ngoặc cân bằng', 'Kiểm tra chuỗi chứa (), [], {} có đóng mở đúng không.'],
  ['Tìm giao của hai mảng', 'Trả về các giá trị xuất hiện trong cả hai mảng, không trùng.'],
  ['Tính giai thừa', 'Viết factorial và xử lý đầu vào âm/không nguyên.'],
  ['Memoize cơ bản', 'Tạo hàm memoize cho hàm một đối số.'],
  ['Debounce về mặt tư duy', 'Giải thích debounce bằng ví dụ và tự viết phiên bản đơn giản.'],
  ['Promise.all', 'Viết ví dụ chạy hai công việc async song song và nhận kết quả.'],
  ['Fetch và xử lý lỗi', 'Viết hàm fetch dữ liệu có kiểm tra HTTP status và try/catch.'],
  ['Object destructuring', 'Trích xuất và đổi tên thuộc tính từ một object.'],
  ['Đếm ngày', 'Viết hàm kiểm tra ngày hợp lệ theo YYYY-MM-DD.'],
  ['Tách email domain', 'Lấy tên miền từ một địa chỉ email hợp lệ đơn giản.'],
  ['Pagination', 'Chia danh sách thành các trang theo page và pageSize.'],
  ['So sánh hai object', 'Viết hàm so sánh shallow equality cho hai object.'],
  ['Ôn tập và refactor', 'Chọn một bài cũ, bổ sung edge cases và cải thiện tên biến/test.'],
];

const start = new Date(2026, 10, 16);
const today = new Date(yyyy, now.getMonth(), now.getDate());
const days = Math.round((today - start) / 86400000);
const index = ((days % tasks.length) + tasks.length) % tasks.length;
const [title, description] = tasks[index];

const journalDir = path.join(__dirname, '..', 'daily');
const challengeDir = path.join(__dirname, '..', 'challenges');
fs.mkdirSync(journalDir, { recursive: true });
fs.mkdirSync(challengeDir, { recursive: true });

const journalPath = path.join(journalDir, `${date}.md`);
const challengePath = path.join(challengeDir, `${date}.js`);

if (!fs.existsSync(journalPath)) {
  fs.writeFileSync(journalPath, `# ${date}\n\n## Bài hôm nay\n${title}: ${description}\n\n## Cách giải / điều học được\n- TODO: tự ghi lại sau khi hoàn thành.\n\n## Kiểm thử\n- TODO: ghi input, expected output và edge case.\n`, 'utf8');
  console.log(`Created ${path.relative(process.cwd(), journalPath)}`);
} else {
  console.log(`Already exists: ${path.relative(process.cwd(), journalPath)}`);
}

if (!fs.existsSync(challengePath)) {
  fs.writeFileSync(challengePath, `/**\n * ${title}\n * ${description}\n * Viết code, thử input / output và ghi lời giải vào nhật ký.\n */\nfunction solve(input) {\n  // TODO: hoàn thiện bài tập trước khi commit.\n  return input;\n}\n\nmodule.exports = { solve };\n`, 'utf8');
  console.log(`Created ${path.relative(process.cwd(), challengePath)}`);
} else {
  console.log(`Already exists: ${path.relative(process.cwd(), challengePath)}`);
}

console.log(`Today's topic: ${title}`);
