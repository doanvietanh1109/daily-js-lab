/** Loại giá trị trùng lặp, giữ nguyên thứ tự xuất hiện đầu tiên. */
function unique(arr) {
  return [...new Set(arr)];
}

/** Chia mảng thành các nhóm tối đa size phần tử. */
function chunk(arr, size) {
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError('size must be a positive integer');
  }

  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

/** Đếm số lần xuất hiện của mỗi giá trị, giữ nguyên kiểu khóa. */
function frequency(arr) {
  const counts = new Map();
  for (const value of arr) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}

/** Trả về hai vị trí có tổng bằng target, hoặc null nếu không tồn tại. */
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i += 1) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    if (!seen.has(nums[i])) seen.set(nums[i], i);
  }
  return null;
}

module.exports = { unique, chunk, frequency, twoSum };
