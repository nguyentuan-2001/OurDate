import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Linking, Pressable, View } from 'react-native';

import { Button, Card, Screen, Text } from '@/components/ui';
import { LeafletMap } from '@/components/map/LeafletMap';
import { useAuth } from '@/features/auth/AuthProvider';
import { useCouple } from '@/features/couple/CoupleProvider';
import type { PlaceResult } from '@/features/places/placesSearch';
import { savePlace, unsavePlace } from '@/features/places/savedPlaces';
import { useCurrentLocation } from '@/features/places/useCurrentLocation';
import { usePreferences } from '@/features/preferences/PreferencesProvider';
import { computeRoute, type RouteResult } from '@/features/routes/computeRoute';
import { useTheme } from '@/hooks/use-theme';

const TRANSPORT_MODE_LABELS: Record<string, string> = {
  DRIVE: 'ô tô',
  TWO_WHEELER: 'xe máy',
  WALK: 'đi bộ',
  TRANSIT: 'phương tiện công cộng',
};

function formatDistanceKm(meters: number): string {
  return `${(meters / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} km`;
}

function formatDurationMinutes(seconds: number): string {
  const minutes = Math.round(seconds / 60);
  return minutes < 1 ? 'dưới 1 phút' : `khoảng ${minutes} phút`;
}

export default function PlaceDetailScreen() {
  const { colors, spacing } = useTheme();
  const { couple } = useCouple();
  const { session } = useAuth();
  const { preferences } = usePreferences();
  const currentLocation = useCurrentLocation();
  const params = useLocalSearchParams<{ place?: string; saved?: string }>();

  const [isSaved, setIsSaved] = useState(params.saved === '1');
  const [isSaving, setIsSaving] = useState(false);
  const [route, setRoute] = useState<{ result?: RouteResult; error?: string } | null>(null);
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);

  let place: PlaceResult | null = null;
  try {
    place = params.place ? (JSON.parse(params.place) as PlaceResult) : null;
  } catch {
    place = null;
  }

  useEffect(() => {
    if (!place || currentLocation.status !== 'granted' || currentLocation.latitude === null || currentLocation.longitude === null) {
      return;
    }
    const origin = { latitude: currentLocation.latitude, longitude: currentLocation.longitude };
    const destination = { latitude: place.latitude, longitude: place.longitude };
    queueMicrotask(() => {
      setIsLoadingRoute(true);
      computeRoute({ origin, destination, transportMode: preferences.transportMode }).then((res) => {
        setRoute(res);
        setIsLoadingRoute(false);
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ tính lại khi toạ độ/phương tiện thay đổi, không phải mỗi lần đối tượng place/location đổi tham chiếu.
  }, [place?.latitude, place?.longitude, currentLocation.status, currentLocation.latitude, currentLocation.longitude, preferences.transportMode]);

  if (!place) {
    return (
      <Screen>
        <Text variant="body" color="textSecondary">
          Không có dữ liệu địa điểm.
        </Text>
      </Screen>
    );
  }

  async function toggleFavorite() {
    if (!place || !couple || !session) return;
    setIsSaving(true);
    const result = isSaved
      ? await unsavePlace(couple.id, place.placeId)
      : await savePlace(couple.id, session.user.id, place);
    setIsSaving(false);
    if (result.error) {
      Alert.alert('Lỗi', result.error);
      return;
    }
    setIsSaved(!isSaved);
  }

  function openInMaps() {
    if (!place) return;
    const url = `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Lỗi', 'Không mở được bản đồ.');
    });
  }

  function callPhone() {
    if (!place?.phone) return;
    Linking.openURL(`tel:${place.phone}`).catch(() => {
      Alert.alert('Lỗi', 'Không gọi được số điện thoại này.');
    });
  }

  return (
    <Screen scroll>
      <View style={{ gap: spacing.lg, paddingTop: spacing.xxl }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text variant="title" style={{ flex: 1 }} numberOfLines={1}>
            {place.name}
          </Text>
          <Pressable onPress={toggleFavorite} disabled={isSaving} hitSlop={8}>
            <Ionicons
              name={isSaved ? 'heart' : 'heart-outline'}
              size={24}
              color={isSaved ? colors.primary : colors.textSecondary}
            />
          </Pressable>
        </View>

        <LeafletMap markers={[{ latitude: place.latitude, longitude: place.longitude, title: place.name }]} />

        <Card style={{ gap: spacing.md }}>
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <Ionicons name="location-outline" size={20} color={colors.primary} />
            <Text variant="body" style={{ flex: 1 }}>
              {place.formattedAddress || 'Chưa có địa chỉ chi tiết'}
            </Text>
          </View>

          {place.openingHours ? (
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Ionicons name="time-outline" size={20} color={colors.primary} />
              <Text variant="body" style={{ flex: 1 }}>
                {place.openingHours}
              </Text>
            </View>
          ) : (
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Ionicons name="time-outline" size={20} color={colors.textSecondary} />
              <Text variant="body" color="textSecondary" style={{ flex: 1 }}>
                Chưa có thông tin giờ mở cửa
              </Text>
            </View>
          )}

          {place.phone ? (
            <Pressable onPress={callPhone} style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Ionicons name="call-outline" size={20} color={colors.primary} />
              <Text variant="body" color="primary" style={{ flex: 1 }}>
                {place.phone}
              </Text>
            </Pressable>
          ) : (
            <View style={{ flexDirection: 'row', gap: spacing.sm }}>
              <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
              <Text variant="body" color="textSecondary" style={{ flex: 1 }}>
                Chưa có số điện thoại
              </Text>
            </View>
          )}

          <Text variant="caption" color="textSecondary">
            Nguồn: OpenStreetMap — dữ liệu do cộng đồng đóng góp, có thể chưa đầy đủ.
          </Text>
        </Card>

        <Card style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
            <Ionicons name="navigate-outline" size={20} color={colors.primary} />
            <Text variant="bodyMedium">Khoảng cách từ vị trí của bạn</Text>
          </View>

          {currentLocation.status === 'loading' && (
            <Text variant="body" color="textSecondary">
              Đang xác định vị trí của bạn...
            </Text>
          )}

          {currentLocation.status === 'denied' || currentLocation.status === 'error' ? (
            <View style={{ gap: spacing.sm }}>
              <Text variant="body" color="textSecondary">
                {currentLocation.errorMessage}
              </Text>
              <Button label="Thử lại" variant="ghost" onPress={currentLocation.retry} />
            </View>
          ) : null}

          {currentLocation.status === 'granted' && isLoadingRoute && (
            <Text variant="body" color="textSecondary">
              Đang tính khoảng cách...
            </Text>
          )}

          {currentLocation.status === 'granted' && !isLoadingRoute && route?.error && (
            <Text variant="body" color="textSecondary">
              {route.error}
            </Text>
          )}

          {currentLocation.status === 'granted' && !isLoadingRoute && route?.result && (
            <View style={{ gap: spacing.xs }}>
              <Text variant="body">
                {formatDistanceKm(route.result.distanceMeters)} · {formatDurationMinutes(route.result.durationSeconds)} bằng{' '}
                {TRANSPORT_MODE_LABELS[preferences.transportMode]}
              </Text>
              {route.result.note ? (
                <Text variant="caption" color="textSecondary">
                  {route.result.note}
                </Text>
              ) : (
                <Text variant="caption" color="textSecondary">
                  Nguồn: OSRM — tuyến đường thật, không phải ước tính.
                </Text>
              )}
            </View>
          )}
        </Card>

        <Button label="Mở trong Google Maps" onPress={openInMaps} />
      </View>
    </Screen>
  );
}
