// M6-002..006: bộ lập lịch trình xác định (deterministic), KHÔNG dùng AI —
// theo OUR_DATE_BLUEPRINT.md mục 5.5: "Nếu AI API chưa được cấu hình, vẫn
// phải có planner cơ bản dựa trên rule/heuristic". Đây là bộ lập lịch đó;
// AI (M6-007 trở đi) sẽ chỉ thêm phần diễn giải/văn bản sau, không thay thế
// logic chọn địa điểm và tính giờ ở đây.
//
// Nguồn dữ liệu thật dùng lại nguyên bản từ M4/M5 (không lặp lại logic):
// - Địa điểm: `searchPlaces` (Nominatim).
// - Thời gian di chuyển: `computeRoute` (OSRM) — kế thừa luôn giới hạn
//   khoảng cách, xử lý ước tính xe máy/đi bộ và lỗi TRANSIT đã có sẵn.
//
// HẠN CHẾ ĐÃ BIẾT (không bịa để lấp): OpenStreetMap không có dữ liệu
// giá/rating cho hầu hết địa điểm, nên KHÔNG lọc hay ước tính chi phí theo
// từng điểm — `budgetVnd` người dùng nhập chỉ mang tính tham khảo, chưa
// được dùng trong thuật toán. Thời lượng lưu lại mỗi điểm (`DWELL_MINUTES`)
// là giả định lập lịch của hệ thống, không phải giờ mở cửa thật.

import { searchPlaces, type PlaceResult } from '@/features/places/placesSearch';
import type { TransportMode } from '@/features/preferences/PreferencesProvider';
import { computeRoute } from '@/features/routes/computeRoute';

const SEARCH_TERMS: Record<string, string> = {
  food: 'restaurant',
  cafe: 'cafe',
  photo: 'tourist attraction',
  walk: 'park',
  play: 'entertainment',
  movie: 'cinema',
};

const DWELL_MINUTES: Record<string, number> = {
  food: 90,
  cafe: 75,
  photo: 60,
  walk: 45,
  play: 90,
  movie: 150,
};
const DEFAULT_DWELL_MINUTES = 60;

const MAX_INTERESTS = 4;
const MAX_ACTIVITY_STOPS = 5;
const PICKUP_BUFFER_MINUTES = 5;

export type GeoPoint = { latitude: number; longitude: number };

export type PlannerInput = {
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  transportMode: TransportMode;
  radiusKm: number;
  interests: string[];
  avoid: string[];
};

export type GeneratedStop = {
  place: PlaceResult;
  interest: string | null;
  isPickup: boolean;
  arrivalTime: string;
  departureTime: string;
  durationMinutes: number;
  travelFromPreviousMinutes: number;
  distanceFromPreviousM: number;
  travelIsEstimate: boolean;
  travelNote: string | null;
};

export type GeneratedItinerary = {
  stops: GeneratedStop[];
  endsAt: string;
  totalTravelMinutes: number;
  totalDistanceM: number;
};

// Xuất ra (không chỉ dùng nội bộ) để màn hình kết quả lịch trình có thể tính
// lại giờ đến/đi khi người dùng xoá một chặng (M6-011) — không lặp lại logic.
export function parseTimeToMinutes(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function formatMinutesToTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60) % 24;
  const minutes = Math.round(totalMinutes % 60);
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

function haversineMeters(a: GeoPoint, b: GeoPoint): number {
  const earthRadiusM = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadiusM * Math.asin(Math.sqrt(h));
}

// So khớp chuỗi đơn giản (không chuẩn hoá dấu tiếng Việt) — chỉ là bộ lọc
// tốt-nhất-có-thể theo "điều cần tránh", không đảm bảo loại hết mọi trường hợp.
function matchesAvoid(place: PlaceResult, avoid: string[]): boolean {
  if (avoid.length === 0) return false;
  const haystack = `${place.name} ${place.formattedAddress}`.toLowerCase();
  return avoid.some((term) => term.trim().length > 0 && haystack.includes(term.trim().toLowerCase()));
}

function pickupStop(point: GeoPoint, travelMinutes: number, distanceMeters: number, arrivalMinutes: number, isEstimate: boolean, note: string | null): GeneratedStop {
  return {
    place: {
      provider: 'openstreetmap',
      placeId: 'pickup',
      name: 'Đón người yêu',
      formattedAddress: '',
      latitude: point.latitude,
      longitude: point.longitude,
      openingHours: null,
      phone: null,
    },
    interest: null,
    isPickup: true,
    arrivalTime: formatMinutesToTime(arrivalMinutes),
    departureTime: formatMinutesToTime(arrivalMinutes + PICKUP_BUFFER_MINUTES),
    durationMinutes: PICKUP_BUFFER_MINUTES,
    travelFromPreviousMinutes: travelMinutes,
    distanceFromPreviousM: Math.round(distanceMeters),
    travelIsEstimate: isEstimate,
    travelNote: note,
  };
}

export async function generateItinerary(
  input: PlannerInput,
  startPoint: GeoPoint,
  pickupPoint: GeoPoint | null,
): Promise<{ itinerary?: GeneratedItinerary; error?: string }> {
  const startMinutes = parseTimeToMinutes(input.startTime);
  const endMinutes = parseTimeToMinutes(input.endTime);
  if (startMinutes === null || endMinutes === null) {
    return { error: 'Giờ bắt đầu/kết thúc không hợp lệ (định dạng HH:mm).' };
  }
  if (endMinutes <= startMinutes) {
    return { error: 'Giờ kết thúc phải sau giờ bắt đầu.' };
  }
  if (!Number.isFinite(input.radiusKm) || input.radiusKm <= 0) {
    return { error: 'Bán kính khám phá không hợp lệ.' };
  }

  const interests = Array.from(new Set(input.interests)).slice(0, MAX_INTERESTS);
  if (interests.length === 0) {
    return { error: 'Vui lòng chọn ít nhất một sở thích để tìm địa điểm.' };
  }

  let clockMinutes = startMinutes;
  let currentPoint: GeoPoint = startPoint;
  const stops: GeneratedStop[] = [];
  let totalTravelMinutes = 0;
  let totalDistanceM = 0;

  if (pickupPoint) {
    const route = await computeRoute({ origin: currentPoint, destination: pickupPoint, transportMode: input.transportMode });
    if (!route.result) {
      return { error: `Không tính được tuyến đón người yêu: ${route.error ?? 'không rõ lý do'}` };
    }
    const travelMinutes = Math.round(route.result.durationSeconds / 60);
    const arrivalMinutes = clockMinutes + travelMinutes;
    clockMinutes = arrivalMinutes + PICKUP_BUFFER_MINUTES;
    if (clockMinutes > endMinutes) {
      return { error: 'Không đủ thời gian để đón người yêu trước khi hết khung giờ đã chọn.' };
    }
    stops.push(pickupStop(pickupPoint, travelMinutes, route.result.distanceMeters, arrivalMinutes, route.result.isEstimate, route.result.note));
    totalTravelMinutes += travelMinutes;
    totalDistanceM += route.result.distanceMeters;
    currentPoint = pickupPoint;
  }

  const radiusM = Math.round(input.radiusKm * 1000);
  const candidateGroups = await Promise.all(
    interests.map(async (interest) => {
      const term = SEARCH_TERMS[interest];
      if (!term) return [] as { place: PlaceResult; interest: string }[];
      const result = await searchPlaces({
        query: term,
        latitude: currentPoint.latitude,
        longitude: currentPoint.longitude,
        radiusM,
      });
      return (result.items ?? []).map((place) => ({ place, interest }));
    }),
  );

  const seenPlaceIds = new Set<string>();
  const remaining: { place: PlaceResult; interest: string }[] = [];
  for (const group of candidateGroups) {
    for (const entry of group) {
      if (seenPlaceIds.has(entry.place.placeId)) continue;
      if (matchesAvoid(entry.place, input.avoid)) continue;
      seenPlaceIds.add(entry.place.placeId);
      remaining.push(entry);
    }
  }

  if (remaining.length === 0) {
    return { error: 'Không tìm được địa điểm phù hợp với sở thích đã chọn trong bán kính này.' };
  }

  // Heuristic nearest-neighbor: chọn ứng viên gần nhất theo đường chim bay
  // trước (không tốn gọi API), chỉ gọi OSRM thật cho ứng viên ĐÃ CHỌN — giới
  // hạn số lần gọi route theo CLAUDE.md mục 9.
  while (remaining.length > 0 && stops.length - (pickupPoint ? 1 : 0) < MAX_ACTIVITY_STOPS) {
    remaining.sort((a, b) => haversineMeters(currentPoint, a.place) - haversineMeters(currentPoint, b.place));
    const next = remaining.shift();
    if (!next) break;

    const route = await computeRoute({ origin: currentPoint, destination: next.place, transportMode: input.transportMode });
    if (!route.result) continue;

    const travelMinutes = Math.round(route.result.durationSeconds / 60);
    const dwellMinutes = DWELL_MINUTES[next.interest] ?? DEFAULT_DWELL_MINUTES;
    const arrivalMinutes = clockMinutes + travelMinutes;
    const departureMinutes = arrivalMinutes + dwellMinutes;
    if (departureMinutes > endMinutes) continue;

    stops.push({
      place: next.place,
      interest: next.interest,
      isPickup: false,
      arrivalTime: formatMinutesToTime(arrivalMinutes),
      departureTime: formatMinutesToTime(departureMinutes),
      durationMinutes: dwellMinutes,
      travelFromPreviousMinutes: travelMinutes,
      distanceFromPreviousM: Math.round(route.result.distanceMeters),
      travelIsEstimate: route.result.isEstimate,
      travelNote: route.result.note,
    });
    totalTravelMinutes += travelMinutes;
    totalDistanceM += route.result.distanceMeters;
    clockMinutes = departureMinutes;
    currentPoint = next.place;
  }

  if (stops.filter((stop) => !stop.isPickup).length === 0) {
    return {
      error: 'Không đủ thời gian để ghé bất kỳ địa điểm nào trong khung giờ đã chọn — hãy thử khung giờ dài hơn hoặc bán kính rộng hơn.',
    };
  }

  return {
    itinerary: {
      stops,
      endsAt: formatMinutesToTime(clockMinutes),
      totalTravelMinutes,
      totalDistanceM: Math.round(totalDistanceM),
    },
  };
}

// M6-011: thời lượng lưu lại dự kiến cho một chặng mới được thêm thủ công —
// dùng lại đúng bảng giả định của `generateItinerary` (không lặp lại số liệu
// khác nhau giữa hai nơi).
export function dwellMinutesForInterest(interest: string | null): number {
  if (!interest) return DEFAULT_DWELL_MINUTES;
  return DWELL_MINUTES[interest] ?? DEFAULT_DWELL_MINUTES;
}

const MAX_ADD_CANDIDATES = 5;

// M6-011: tìm thêm địa điểm gần một điểm cho trước (thường là chặng cuối của
// lịch trình hiện tại), loại các địa điểm đã có trong lịch trình và loại theo
// "điều cần tránh" — dùng khi người dùng bấm "Thêm chặng" ở màn kết quả.
export async function findMoreCandidates(
  nearPoint: GeoPoint,
  radiusKm: number,
  interests: string[],
  avoid: string[],
  excludePlaceIds: Set<string>,
): Promise<{ candidates?: { place: PlaceResult; interest: string }[]; error?: string }> {
  const selectedInterests = Array.from(new Set(interests)).slice(0, MAX_INTERESTS);
  if (selectedInterests.length === 0) {
    return { error: 'Không có sở thích nào để tìm thêm địa điểm.' };
  }
  if (!Number.isFinite(radiusKm) || radiusKm <= 0) {
    return { error: 'Bán kính khám phá không hợp lệ.' };
  }

  const radiusM = Math.round(radiusKm * 1000);
  const candidateGroups = await Promise.all(
    selectedInterests.map(async (interest) => {
      const term = SEARCH_TERMS[interest];
      if (!term) return [] as { place: PlaceResult; interest: string }[];
      const result = await searchPlaces({
        query: term,
        latitude: nearPoint.latitude,
        longitude: nearPoint.longitude,
        radiusM,
      });
      return (result.items ?? []).map((place) => ({ place, interest }));
    }),
  );

  const seen = new Set(excludePlaceIds);
  const candidates: { place: PlaceResult; interest: string }[] = [];
  for (const group of candidateGroups) {
    for (const entry of group) {
      if (seen.has(entry.place.placeId)) continue;
      if (matchesAvoid(entry.place, avoid)) continue;
      seen.add(entry.place.placeId);
      candidates.push(entry);
    }
  }

  if (candidates.length === 0) {
    return { error: 'Không tìm thêm được địa điểm phù hợp gần chặng cuối.' };
  }

  candidates.sort((a, b) => haversineMeters(nearPoint, a.place) - haversineMeters(nearPoint, b.place));
  return { candidates: candidates.slice(0, MAX_ADD_CANDIDATES) };
}
