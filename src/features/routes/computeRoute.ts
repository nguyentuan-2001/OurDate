// M5-003/004/005/007: tính khoảng cách + thời gian di chuyển thật.
//
// Dùng OSRM (Open Source Routing Machine) — máy chủ demo công khai,
// miễn phí, không cần tài khoản/key. Lý do không dùng Google Routes API:
// cùng vấn đề billing của BUG-012/BUG-013 (Google bắt buộc thẻ thanh
// toán). Đã xác nhận với chủ dự án qua AskUserQuestion (2026-11-26).
//
// HẠN CHẾ THẬT (đã xác nhận bằng cách gọi thử): máy chủ demo công khai
// của OSRM chỉ thật sự tính tuyến cho Ô TÔ — gọi profile "walking"/
// "cycling" trả về y hệt kết quả "driving" (không tính tuyến riêng).
// Vì vậy:
// - DRIVE: dùng thẳng khoảng cách + thời gian thật từ OSRM.
// - TWO_WHEELER: dùng khoảng cách + thời gian từ tuyến ô tô làm ƯỚC TÍNH
//   (ghi rõ `isEstimate: true` + note) — xe máy Việt Nam thực tế có thể
//   nhanh/chậm hơn tuỳ giờ cao điểm, không coi đây là số liệu chính xác.
// - WALK: tự tính thời gian = khoảng cách (từ OSRM, theo mạng lưới
//   đường ô tô) / tốc độ đi bộ trung bình 5 km/h — ƯỚC TÍNH, không phải
//   tuyến đi bộ thật (có thể bỏ qua ngõ/lối tắt chỉ người đi bộ dùng được).
// - TRANSIT: KHÔNG hỗ trợ — trả lỗi rõ ràng, không bịa số liệu.
//
// Chính sách dùng của OSRM demo server: chỉ dành cho test nhẹ, không
// phải hạ tầng production — nếu ứng dụng mở rộng nhiều người dùng hơn,
// cần tự host OSRM hoặc đổi sang nhà cung cấp routing trả phí/có hạn mức
// miễn phí riêng (ví dụ OpenRouteService, cần đăng ký key).

import type { TransportMode } from '@/features/preferences/PreferencesProvider';

const OSRM_BASE_URL = 'http://router.project-osrm.org/route/v1/driving';
const WALKING_SPEED_M_PER_S = 1.389; // 5 km/h — tốc độ đi bộ trung bình.
const MAX_COORDINATE_KM_APART = 100; // Giới hạn hợp lý cho một buổi hẹn hò.

// M5-009: cache đơn giản trong bộ nhớ (mất khi đóng app) — máy chủ demo
// công khai của OSRM chỉ dành cho test nhẹ, nên tránh gọi lặp lại cùng một
// cặp toạ độ (ví dụ khi người dùng mở lại cùng một địa điểm nhiều lần).
const ROUTE_CACHE_TTL_MS = 10 * 60 * 1000;
const routeCache = new Map<string, { expiresAt: number; result: RouteResult }>();

export type RouteResult = {
  distanceMeters: number;
  durationSeconds: number;
  isEstimate: boolean;
  note: string | null;
};

type ComputeRouteParams = {
  origin: { latitude: number; longitude: number };
  destination: { latitude: number; longitude: number };
  transportMode: TransportMode;
};

function haversineMeters(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function validateCoords(point: { latitude: number; longitude: number }): boolean {
  return (
    typeof point.latitude === 'number' &&
    typeof point.longitude === 'number' &&
    point.latitude >= -90 &&
    point.latitude <= 90 &&
    point.longitude >= -180 &&
    point.longitude <= 180
  );
}

export async function computeRoute(params: ComputeRouteParams): Promise<{ result?: RouteResult; error?: string }> {
  const { origin, destination, transportMode } = params;

  if (!validateCoords(origin) || !validateCoords(destination)) {
    return { error: 'Toạ độ không hợp lệ.' };
  }
  if (haversineMeters(origin, destination) / 1000 > MAX_COORDINATE_KM_APART) {
    return { error: 'Khoảng cách quá xa để tính thời gian di chuyển cho một buổi hẹn hò.' };
  }

  if (transportMode === 'TRANSIT') {
    return { error: 'Chưa hỗ trợ tính thời gian di chuyển bằng phương tiện công cộng. Hãy thử Ô tô hoặc Xe máy.' };
  }

  const cacheKey = `${origin.latitude.toFixed(3)},${origin.longitude.toFixed(3)}|${destination.latitude.toFixed(3)},${destination.longitude.toFixed(3)}|${transportMode}`;
  const cached = routeCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return { result: cached.result };
  }

  const url = `${OSRM_BASE_URL}/${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}?overview=false`;

  let response: Response;
  try {
    response = await fetch(url);
  } catch {
    return { error: 'Không kết nối được tới nguồn dữ liệu tuyến đường, vui lòng thử lại.' };
  }

  if (!response.ok) {
    return { error: 'Nguồn dữ liệu tuyến đường đang gặp sự cố, vui lòng thử lại sau.' };
  }

  const body = (await response.json()) as { code: string; routes?: { distance: number; duration: number }[] };
  if (body.code !== 'Ok' || !body.routes?.[0]) {
    return { error: 'Không tìm được tuyến đường giữa hai điểm này.' };
  }

  const { distance, duration } = body.routes[0];

  let result: RouteResult;
  if (transportMode === 'DRIVE') {
    result = { distanceMeters: distance, durationSeconds: duration, isEstimate: false, note: null };
  } else if (transportMode === 'TWO_WHEELER') {
    result = {
      distanceMeters: distance,
      durationSeconds: duration,
      isEstimate: true,
      note: 'Ước tính theo tuyến ô tô — xe máy thực tế có thể nhanh hoặc chậm hơn tuỳ giờ cao điểm.',
    };
  } else {
    // WALK: ước tính từ khoảng cách đường ô tô thật, không phải tuyến đi bộ thật.
    result = {
      distanceMeters: distance,
      durationSeconds: distance / WALKING_SPEED_M_PER_S,
      isEstimate: true,
      note: 'Ước tính từ khoảng cách đường thật (tốc độ đi bộ trung bình 5 km/h) — không phải tuyến đi bộ thật.',
    };
  }

  routeCache.set(cacheKey, { expiresAt: Date.now() + ROUTE_CACHE_TTL_MS, result });
  return { result };
}
