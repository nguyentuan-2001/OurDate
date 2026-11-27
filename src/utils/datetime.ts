/** Phân tích ngày dạng Việt Nam "DD/MM/YYYY" — trả về null nếu sai định dạng hoặc không phải ngày hợp lệ. */
export function parseVietnameseDate(value: string): { year: number; month: number; day: number } | null {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const date = new Date(year, month - 1, day);
  // `Date` tự "lăn" ngày không hợp lệ (ví dụ 31/02) sang tháng kế tiếp — kiểm
  // tra ngược lại để chắc chắn đúng là ngày người dùng nhập.
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return { year, month, day };
}

/** Ghép ngày (đã phân tích) với giờ "HH:mm" thành một `Date` cụ thể theo giờ địa phương của thiết bị. */
export function combineDateAndTime(
  date: { year: number; month: number; day: number },
  timeHhMm: string,
): Date | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(timeHhMm.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return new Date(date.year, date.month - 1, date.day, hours, minutes, 0, 0);
}

/** Lấy số nguyên VND từ chuỗi hiển thị có định dạng (ví dụ "500.000đ") — null nếu không có chữ số nào. */
export function parseVndAmount(display: string): number | null {
  const digitsOnly = display.replace(/[^0-9]/g, '');
  if (!digitsOnly) return null;
  return Number(digitsOnly);
}
