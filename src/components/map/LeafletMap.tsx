// M5-001/002: bản đồ thật qua OpenStreetMap, không dùng react-native-maps vì
// trên Android thư viện đó bắt buộc Google Maps SDK (cùng vấn đề billing như
// Google Places ở Milestone 4 — xem PROGRESS.md mục 10, BUG-012). Chủ dự án
// đã xác nhận qua AskUserQuestion: dùng WebView + Leaflet.js để giữ được
// Expo Go (không cần custom dev client).
//
// Tile OpenStreetMap công khai (tile.openstreetmap.org) chỉ phù hợp mức dùng
// rất nhẹ (app 2 người dùng) — nếu sau này có nhiều người dùng hơn, cần đổi
// sang nhà cung cấp tile thương mại có gói miễn phí (ví dụ MapTiler, Stadia
// Maps) để tuân thủ chính sách dùng của OpenStreetMap Foundation.
import { WebView } from 'react-native-webview';
import { View } from 'react-native';

import { useTheme } from '@/hooks/use-theme';

export type MapMarker = {
  latitude: number;
  longitude: number;
  title?: string;
};

type LeafletMapProps = {
  markers: MapMarker[];
  height?: number;
};

function escapeForScript(value: string): string {
  return JSON.stringify(value);
}

function buildHtml(markers: MapMarker[]): string {
  const center = markers[0] ?? { latitude: 21.0285, longitude: 105.8542 };
  const markerScript = markers
    .map((m) => {
      const popup = m.title ? `.bindPopup(${escapeForScript(m.title)})` : '';
      return `L.marker([${m.latitude}, ${m.longitude}]).addTo(map)${popup};`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <style>html, body, #map { height: 100%; margin: 0; padding: 0; }</style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    var map = L.map('map', { zoomControl: false }).setView([${center.latitude}, ${center.longitude}], 15);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);
    ${markerScript}
  </script>
</body>
</html>`;
}

export function LeafletMap({ markers, height = 200 }: LeafletMapProps) {
  const { radius } = useTheme();
  if (markers.length === 0) return null;

  return (
    <View style={{ height, borderRadius: radius.lg, overflow: 'hidden' }}>
      <WebView
        originWhitelist={['*']}
        source={{ html: buildHtml(markers) }}
        style={{ flex: 1 }}
        scrollEnabled={false}
      />
    </View>
  );
}
