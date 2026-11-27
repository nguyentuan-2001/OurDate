import * as Location from 'expo-location';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

type LocationState = {
  latitude: number | null;
  longitude: number | null;
  status: 'loading' | 'granted' | 'denied' | 'error';
  errorMessage?: string;
};

type CurrentLocationContextValue = LocationState & { retry: () => void };

const CurrentLocationContext = createContext<CurrentLocationContextValue | null>(null);

// Dùng Provider (thay vì mỗi màn hình tự gọi expo-location riêng) để chỉ xin
// vị trí GPS MỘT LẦN cho cả phiên dùng app — tránh mỗi lần mở một màn hình
// mới (ví dụ từ Khám phá sang Chi tiết địa điểm) lại phải đợi lấy GPS lại từ
// đầu, gây cảm giác chậm dù vị trí vừa lấy xong vài giây trước.
export function CurrentLocationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LocationState>({ latitude: null, longitude: null, status: 'loading' });

  const requestLocation = useCallback(async () => {
    setState((prev) => ({ ...prev, status: 'loading' }));
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setState({
        latitude: null,
        longitude: null,
        status: 'denied',
        errorMessage: 'Cần quyền truy cập vị trí để tìm địa điểm gần bạn.',
      });
      return;
    }
    try {
      const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setState({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        status: 'granted',
      });
      return;
    } catch {
      // getCurrentPositionAsync có thể lỗi dù đã có quyền — thường do tín hiệu
      // GPS yếu (trong nhà) hoặc dịch vụ định vị hệ thống đang tắt/chậm phản
      // hồi. Thử lấy vị trí ĐÃ BIẾT gần nhất của máy (vẫn là vị trí thật của
      // thiết bị, không phải bịa) trước khi báo lỗi hẳn.
    }
    try {
      const lastKnown = await Location.getLastKnownPositionAsync({});
      if (lastKnown) {
        setState({
          latitude: lastKnown.coords.latitude,
          longitude: lastKnown.coords.longitude,
          status: 'granted',
        });
        return;
      }
    } catch {
      // Bỏ qua — sẽ rơi xuống báo lỗi bên dưới.
    }
    setState({
      latitude: null,
      longitude: null,
      status: 'error',
      errorMessage:
        'Không lấy được vị trí hiện tại (tín hiệu GPS yếu hoặc dịch vụ định vị của máy đang tắt) — vui lòng thử lại hoặc chọn một địa chỉ riêng tư làm điểm bắt đầu.',
    });
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      requestLocation();
    });
  }, [requestLocation]);

  return (
    <CurrentLocationContext.Provider value={{ ...state, retry: requestLocation }}>
      {children}
    </CurrentLocationContext.Provider>
  );
}

export function useCurrentLocation() {
  const ctx = useContext(CurrentLocationContext);
  if (!ctx) {
    throw new Error('useCurrentLocation phải được dùng bên trong CurrentLocationProvider');
  }
  return ctx;
}
