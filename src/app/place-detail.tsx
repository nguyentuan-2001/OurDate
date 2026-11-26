import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, Pressable, View } from 'react-native';

import { Button, Card, Screen, Text } from '@/components/ui';
import { LeafletMap } from '@/components/map/LeafletMap';
import { useAuth } from '@/features/auth/AuthProvider';
import { useCouple } from '@/features/couple/CoupleProvider';
import type { PlaceResult } from '@/features/places/placesSearch';
import { savePlace, unsavePlace } from '@/features/places/savedPlaces';
import { useTheme } from '@/hooks/use-theme';

export default function PlaceDetailScreen() {
  const { colors, spacing } = useTheme();
  const { couple } = useCouple();
  const { session } = useAuth();
  const params = useLocalSearchParams<{ place?: string; saved?: string }>();

  const [isSaved, setIsSaved] = useState(params.saved === '1');
  const [isSaving, setIsSaving] = useState(false);

  let place: PlaceResult | null = null;
  try {
    place = params.place ? (JSON.parse(params.place) as PlaceResult) : null;
  } catch {
    place = null;
  }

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

        <Button label="Mở trong Google Maps" onPress={openInMaps} />
      </View>
    </Screen>
  );
}
