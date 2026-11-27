import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, View } from 'react-native';

import { Button, Card, Chip, EmptyState, Screen, Text } from '@/components/ui';
import { interestOptions } from '@/constants/mock-data';
import { useCouple } from '@/features/couple/CoupleProvider';
import type { PlaceResult } from '@/features/places/placesSearch';
import {
  dwellMinutesForInterest,
  findMoreCandidates,
  formatMinutesToTime,
  parseTimeToMinutes,
  type GeneratedItinerary,
  type GeneratedStop,
  type GeoPoint,
} from '@/features/planner/generateItinerary';
import { saveItinerary, type OriginType } from '@/features/planner/savedItineraries';
import type { TransportMode } from '@/features/preferences/PreferencesProvider';
import { computeRoute } from '@/features/routes/computeRoute';
import { useTheme } from '@/hooks/use-theme';
import { combineDateAndTime, parseVndAmount } from '@/utils/datetime';

const tabs = ['Tổng quan', 'Bản đồ', 'Chi tiết'] as const;

const TRANSPORT_MODE_LABELS: Record<string, string> = {
  DRIVE: 'ô tô',
  TWO_WHEELER: 'xe máy',
  WALK: 'đi bộ',
  TRANSIT: 'phương tiện công cộng',
};

type PlanMeta = {
  date: string;
  parsedDate: { year: number; month: number; day: number };
  startTime: string;
  endTime: string;
  transportMode: TransportMode;
  budget: string;
  radiusKm: number;
  interests: string[];
  avoid: string[];
  pickupPartnerFirst: boolean;
  originType: OriginType;
  originPrivateLocationId: string | null;
  startPoint: GeoPoint;
};

function formatDistanceKm(meters: number): string {
  return `${(meters / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} km`;
}

// M6-011 (xoá chặng): tính lại giờ đến/đi + tuyến đường cho mọi chặng SAU
// điểm vừa xoá — không chỉ chặng kế tiếp — vì giờ xuất phát của chúng đều
// dịch chuyển theo. Gọi lại OSRM thật cho từng chặng bị ảnh hưởng (không bịa
// số liệu, không chỉ cộng/trừ ước lượng).
async function recomputeFrom(
  stopsAfterRemoval: GeneratedStop[],
  fromIndex: number,
  previousPoint: GeoPoint,
  previousClockMinutes: number,
  transportMode: TransportMode,
): Promise<{ stops?: GeneratedStop[]; error?: string }> {
  let currentPoint = previousPoint;
  let clockMinutes = previousClockMinutes;
  const recomputedTail: GeneratedStop[] = [];

  for (let i = fromIndex; i < stopsAfterRemoval.length; i++) {
    const stop = stopsAfterRemoval[i];
    const route = await computeRoute({ origin: currentPoint, destination: stop.place, transportMode });
    if (!route.result) {
      return { error: route.error ?? 'Không tính lại được tuyến đường.' };
    }
    const travelMinutes = Math.round(route.result.durationSeconds / 60);
    const arrivalMinutes = clockMinutes + travelMinutes;
    const departureMinutes = arrivalMinutes + stop.durationMinutes;
    recomputedTail.push({
      ...stop,
      arrivalTime: formatMinutesToTime(arrivalMinutes),
      departureTime: formatMinutesToTime(departureMinutes),
      travelFromPreviousMinutes: travelMinutes,
      distanceFromPreviousM: Math.round(route.result.distanceMeters),
      travelIsEstimate: route.result.isEstimate,
      travelNote: route.result.note,
    });
    clockMinutes = departureMinutes;
    currentPoint = stop.place;
  }

  return { stops: [...stopsAfterRemoval.slice(0, fromIndex), ...recomputedTail] };
}

export default function ItineraryResultScreen() {
  const { colors, spacing, radius } = useTheme();
  const { couple } = useCouple();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('Tổng quan');
  const params = useLocalSearchParams<{ itinerary?: string; meta?: string }>();

  let initialItinerary: GeneratedItinerary | null = null;
  let meta: PlanMeta | null = null;
  try {
    initialItinerary = params.itinerary ? (JSON.parse(params.itinerary) as GeneratedItinerary) : null;
    meta = params.meta ? (JSON.parse(params.meta) as PlanMeta) : null;
  } catch {
    initialItinerary = null;
    meta = null;
  }

  const [itinerary, setItinerary] = useState<GeneratedItinerary | null>(initialItinerary);
  const [removingIndex, setRemovingIndex] = useState<number | null>(null);
  const [reorderingIndex, setReorderingIndex] = useState<number | null>(null);
  const [editError, setEditError] = useState<string | undefined>();
  const [addCandidates, setAddCandidates] = useState<{ place: PlaceResult; interest: string }[] | null>(null);
  const [isFindingCandidates, setIsFindingCandidates] = useState(false);
  const [isAddingStop, setIsAddingStop] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | undefined>();
  const [isSaved, setIsSaved] = useState(false);

  function applyRecomputedStops(stops: GeneratedStop[], fallbackEndsAt: string) {
    const totalTravelMinutes = stops.reduce((sum, stop) => sum + stop.travelFromPreviousMinutes, 0);
    const totalDistanceM = stops.reduce((sum, stop) => sum + stop.distanceFromPreviousM, 0);
    const lastStop = stops[stops.length - 1];
    setItinerary({
      stops,
      endsAt: lastStop ? lastStop.departureTime : fallbackEndsAt,
      totalTravelMinutes,
      totalDistanceM,
    });
    setIsSaved(false);
  }

  async function handleRemoveStop(index: number) {
    if (!itinerary || !meta) return;
    const remaining = itinerary.stops.filter((_, i) => i !== index);
    if (remaining.filter((stop) => !stop.isPickup).length === 0) {
      setEditError('Lịch trình cần có ít nhất 1 điểm — không thể xoá chặng cuối cùng.');
      return;
    }

    setEditError(undefined);
    setRemovingIndex(index);

    const previousPoint: GeoPoint = index === 0 ? meta.startPoint : itinerary.stops[index - 1].place;
    const previousClockMinutes =
      index === 0 ? parseTimeToMinutes(meta.startTime) : parseTimeToMinutes(itinerary.stops[index - 1].departureTime);

    if (previousClockMinutes === null) {
      setRemovingIndex(null);
      setEditError('Không xác định được giờ để tính lại lịch trình.');
      return;
    }

    const recomputed = await recomputeFrom(remaining, index, previousPoint, previousClockMinutes, meta.transportMode);
    setRemovingIndex(null);

    if (!recomputed.stops) {
      setEditError(`Không xoá được chặng này: ${recomputed.error}`);
      return;
    }

    applyRecomputedStops(recomputed.stops, meta.startTime);
  }

  async function handleMoveStop(index: number, direction: 'up' | 'down') {
    if (!itinerary || !meta) return;
    const stops = itinerary.stops;
    const swapWithIndex = direction === 'up' ? index - 1 : index + 1;
    if (swapWithIndex < 0 || swapWithIndex >= stops.length) return;
    if (stops[index].isPickup || stops[swapWithIndex].isPickup) return;

    const reordered = [...stops];
    [reordered[index], reordered[swapWithIndex]] = [reordered[swapWithIndex], reordered[index]];

    const fromIndex = Math.min(index, swapWithIndex);
    const previousPoint: GeoPoint = fromIndex === 0 ? meta.startPoint : reordered[fromIndex - 1].place;
    const previousClockMinutes =
      fromIndex === 0 ? parseTimeToMinutes(meta.startTime) : parseTimeToMinutes(reordered[fromIndex - 1].departureTime);

    if (previousClockMinutes === null) {
      setEditError('Không xác định được giờ để sắp xếp lại.');
      return;
    }

    setEditError(undefined);
    setReorderingIndex(index);
    const recomputed = await recomputeFrom(reordered, fromIndex, previousPoint, previousClockMinutes, meta.transportMode);
    setReorderingIndex(null);

    if (!recomputed.stops) {
      setEditError(`Không sắp xếp lại được: ${recomputed.error}`);
      return;
    }

    applyRecomputedStops(recomputed.stops, meta.startTime);
  }

  async function handleFindMoreCandidates() {
    if (!itinerary || !meta) return;
    setEditError(undefined);
    setAddCandidates(null);
    setIsFindingCandidates(true);

    const lastStop = itinerary.stops[itinerary.stops.length - 1];
    const nearPoint: GeoPoint = lastStop ? lastStop.place : meta.startPoint;
    const excludeIds = new Set(itinerary.stops.map((stop) => stop.place.placeId));
    const result = await findMoreCandidates(nearPoint, meta.radiusKm, meta.interests, meta.avoid, excludeIds);
    setIsFindingCandidates(false);

    if (!result.candidates) {
      setEditError(result.error);
      return;
    }
    setAddCandidates(result.candidates);
  }

  async function handleAddCandidate(candidate: { place: PlaceResult; interest: string }) {
    if (!itinerary || !meta) return;
    setIsAddingStop(true);
    setEditError(undefined);

    const lastStop = itinerary.stops[itinerary.stops.length - 1];
    const originPoint: GeoPoint = lastStop ? lastStop.place : meta.startPoint;
    const clockMinutes = lastStop ? parseTimeToMinutes(lastStop.departureTime) : parseTimeToMinutes(meta.startTime);
    if (clockMinutes === null) {
      setIsAddingStop(false);
      setEditError('Không xác định được giờ hiện tại của lịch trình.');
      return;
    }

    const route = await computeRoute({ origin: originPoint, destination: candidate.place, transportMode: meta.transportMode });
    setIsAddingStop(false);

    if (!route.result) {
      setEditError(`Không tính được tuyến tới địa điểm này: ${route.error}`);
      return;
    }

    const travelMinutes = Math.round(route.result.durationSeconds / 60);
    const dwellMinutes = dwellMinutesForInterest(candidate.interest);
    const arrivalMinutes = clockMinutes + travelMinutes;
    const departureMinutes = arrivalMinutes + dwellMinutes;

    const newStop: GeneratedStop = {
      place: candidate.place,
      interest: candidate.interest,
      isPickup: false,
      arrivalTime: formatMinutesToTime(arrivalMinutes),
      departureTime: formatMinutesToTime(departureMinutes),
      durationMinutes: dwellMinutes,
      travelFromPreviousMinutes: travelMinutes,
      distanceFromPreviousM: Math.round(route.result.distanceMeters),
      travelIsEstimate: route.result.isEstimate,
      travelNote: route.result.note,
    };

    applyRecomputedStops([...itinerary.stops, newStop], meta.startTime);
    setAddCandidates(null);
  }

  async function handleSave() {
    if (!itinerary || !meta || !couple) return;
    setSaveError(undefined);
    setIsSaving(true);

    const startsAt = combineDateAndTime(meta.parsedDate, meta.startTime);
    const endsAt = combineDateAndTime(meta.parsedDate, itinerary.endsAt);
    if (!startsAt || !endsAt) {
      setIsSaving(false);
      setSaveError('Không xác định được ngày giờ của lịch trình.');
      return;
    }

    const interestLabels = meta.interests
      .map((value) => interestOptions.find((option) => option.value === value)?.label)
      .filter((label): label is NonNullable<typeof label> => Boolean(label));
    const title = interestLabels.length > 0 ? `${interestLabels.join(' & ')} - ${meta.date}` : `Buổi hẹn - ${meta.date}`;

    const result = await saveItinerary({
      coupleId: couple.id,
      title,
      startsAt,
      endsAt,
      budgetVnd: parseVndAmount(meta.budget),
      transportMode: meta.transportMode,
      originType: meta.originType,
      originPrivateLocationId: meta.originType === 'private_location' ? meta.originPrivateLocationId : null,
      preferencesSnapshot: {
        radiusKm: meta.radiusKm,
        interests: meta.interests,
        avoid: meta.avoid,
        pickupPartnerFirst: meta.pickupPartnerFirst,
      },
      stops: itinerary.stops,
      planDate: meta.parsedDate,
    });

    setIsSaving(false);

    if (result.error) {
      setSaveError(result.error);
      return;
    }
    setIsSaved(true);
    Alert.alert('Đã lưu ♡', 'Lịch trình đã được lưu lại cho cả hai.');
  }

  if (!itinerary || !meta) {
    return (
      <Screen>
        <EmptyState
          icon="calendar-outline"
          title="Chưa có lịch trình nào"
          description='Vào tab AI Date, điền thông tin và bấm "Tạo lịch trình" để xem ở đây.'
        />
      </Screen>
    );
  }

  const endTimeMinutes = parseTimeToMinutes(meta.endTime);
  const actualEndMinutes = parseTimeToMinutes(itinerary.endsAt);
  const endsLate = endTimeMinutes !== null && actualEndMinutes !== null && actualEndMinutes > endTimeMinutes;

  return (
    <Screen scroll padded={false}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: spacing.lg,
        }}
      >
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
        </Pressable>
        <Text variant="subtitle">Lịch trình gợi ý ♡</Text>
        <View style={{ width: 22 }} />
      </View>

      <View
        style={{
          flexDirection: 'row',
          paddingHorizontal: spacing.lg,
          gap: spacing.sm,
          marginBottom: spacing.md,
        }}
      >
        {tabs.map((tab) => (
          <Pressable key={tab} onPress={() => setActiveTab(tab)} style={{ paddingBottom: spacing.xs }}>
            <View
              style={{
                backgroundColor: activeTab === tab ? colors.primarySoft : 'transparent',
                paddingHorizontal: spacing.md,
                paddingVertical: spacing.xs,
                borderRadius: radius.full,
              }}
            >
              <Text variant="bodySmall" color={activeTab === tab ? 'primary' : 'textSecondary'}>
                {tab}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={{ paddingHorizontal: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxxl }}>
        {activeTab !== 'Tổng quan' ? (
          <Card style={{ alignItems: 'center', paddingVertical: spacing.xxl, gap: spacing.sm }}>
            <Ionicons
              name={activeTab === 'Bản đồ' ? 'map-outline' : 'list-outline'}
              size={32}
              color={colors.textSecondary}
            />
            <Text variant="bodyMedium">Chưa khả dụng trong bản demo</Text>
            <Text variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>
              Chế độ xem {activeTab.toLowerCase()} sẽ hoàn thiện ở bản cập nhật sau.
            </Text>
          </Card>
        ) : (
          <>
            <Chip
              label={`${meta.date} · ${meta.startTime}–${meta.endTime} · ${
                TRANSPORT_MODE_LABELS[meta.transportMode] ?? meta.transportMode
              } · Ngân sách dự kiến ${meta.budget}`}
            />

            <View style={{ gap: spacing.md }}>
              {itinerary.stops.map((stop, index) => (
                <View key={`${stop.place.placeId}-${index}`} style={{ flexDirection: 'row', gap: spacing.md }}>
                  <View style={{ alignItems: 'center', width: 16 }}>
                    <View
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 7,
                        borderWidth: 3,
                        borderColor: colors.primaryPressed,
                        backgroundColor: colors.background,
                      }}
                    />
                  </View>
                  <View style={{ flex: 1, gap: spacing.xs }}>
                    <Text variant="bodySmall" color="textSecondary">
                      {stop.arrivalTime} – {stop.departureTime} · di chuyển {stop.travelFromPreviousMinutes} phút (
                      {formatDistanceKm(stop.distanceFromPreviousM)}
                      {stop.travelIsEstimate ? ', ước tính' : ''})
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                      <View
                        style={{
                          width: 52,
                          height: 52,
                          borderRadius: radius.md,
                          backgroundColor: colors.surfaceSecondary,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Ionicons
                          name={stop.isPickup ? 'heart-outline' : 'location-outline'}
                          size={20}
                          color={colors.primary}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text variant="bodyMedium" numberOfLines={1}>
                          {stop.place.name}
                        </Text>
                        <Text variant="caption" color="textSecondary" numberOfLines={1}>
                          {stop.isPickup ? 'Điểm đón' : `${stop.durationMinutes} phút ở đây`}
                        </Text>
                        {stop.travelNote ? (
                          <Text variant="caption" color="textSecondary">
                            {stop.travelNote}
                          </Text>
                        ) : null}
                      </View>
                      {!stop.isPickup ? (
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                          <Pressable
                            onPress={() => handleMoveStop(index, 'up')}
                            disabled={reorderingIndex !== null || index === 0 || itinerary.stops[index - 1].isPickup}
                            hitSlop={8}
                          >
                            <Ionicons
                              name="chevron-up-circle-outline"
                              size={20}
                              color={
                                reorderingIndex !== null || index === 0 || itinerary.stops[index - 1].isPickup
                                  ? colors.border
                                  : colors.textSecondary
                              }
                            />
                          </Pressable>
                          <Pressable
                            onPress={() => handleMoveStop(index, 'down')}
                            disabled={reorderingIndex !== null || index === itinerary.stops.length - 1}
                            hitSlop={8}
                          >
                            <Ionicons
                              name="chevron-down-circle-outline"
                              size={20}
                              color={
                                reorderingIndex !== null || index === itinerary.stops.length - 1
                                  ? colors.border
                                  : colors.textSecondary
                              }
                            />
                          </Pressable>
                          <Pressable
                            onPress={() => handleRemoveStop(index)}
                            disabled={removingIndex !== null}
                            hitSlop={8}
                          >
                            <Ionicons
                              name="close-circle-outline"
                              size={20}
                              color={removingIndex === index ? colors.textSecondary : colors.danger}
                            />
                          </Pressable>
                        </View>
                      ) : null}
                    </View>
                  </View>
                </View>
              ))}
            </View>

            {editError ? (
              <Text variant="caption" color="danger">
                {editError}
              </Text>
            ) : null}

            <View style={{ gap: spacing.sm }}>
              <Button
                label={isFindingCandidates ? 'Đang tìm địa điểm...' : '+ Thêm chặng'}
                variant="ghost"
                onPress={handleFindMoreCandidates}
                disabled={isFindingCandidates || isAddingStop}
              />
              {addCandidates ? (
                <Card style={{ gap: spacing.xs }}>
                  {addCandidates.map((candidate) => (
                    <Pressable
                      key={candidate.place.placeId}
                      onPress={() => handleAddCandidate(candidate)}
                      disabled={isAddingStop}
                      style={{ paddingVertical: spacing.xs }}
                    >
                      <Text variant="bodyMedium" numberOfLines={1}>
                        {candidate.place.name}
                      </Text>
                      <Text variant="caption" color="textSecondary" numberOfLines={1}>
                        {candidate.place.formattedAddress || 'Chưa có địa chỉ chi tiết'}
                      </Text>
                    </Pressable>
                  ))}
                </Card>
              ) : null}
            </View>

            <Card style={{ gap: spacing.sm }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text variant="bodySmall">Kết thúc dự kiến</Text>
                <Text variant="bodyMedium" color={endsLate ? 'danger' : 'primary'}>
                  {itinerary.endsAt}
                </Text>
              </View>
              {endsLate ? (
                <Text variant="caption" color="danger">
                  Muộn hơn giờ bạn đã chọn ({meta.endTime}) sau khi chỉnh sửa.
                </Text>
              ) : null}
              <View
                style={{
                  flexDirection: 'row',
                  gap: spacing.lg,
                  borderTopWidth: 1,
                  borderTopColor: colors.border,
                  paddingTop: spacing.sm,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                  <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                  <Text variant="caption" color="textSecondary">
                    {itinerary.totalTravelMinutes} phút di chuyển
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
                  <Ionicons name="navigate-outline" size={14} color={colors.textSecondary} />
                  <Text variant="caption" color="textSecondary">
                    {formatDistanceKm(itinerary.totalDistanceM)}
                  </Text>
                </View>
              </View>
              <Text variant="caption" color="textSecondary">
                Chưa có dữ liệu giá từ OpenStreetMap cho từng địa điểm, nên chưa thể ước tính tổng chi phí.
              </Text>
            </Card>

            <Text variant="caption" color="textSecondary">
              Địa điểm: OpenStreetMap. Thời gian di chuyển: OSRM (ô tô là số liệu thật; các phương tiện khác
              là ước tính, xem ghi chú từng chặng).
            </Text>

            {saveError ? (
              <Text variant="caption" color="danger">
                {saveError}
              </Text>
            ) : null}

            <Pressable
              onPress={handleSave}
              disabled={isSaving || isSaved}
              style={({ pressed }) => ({
                backgroundColor: pressed ? colors.primaryPressed : colors.primary,
                borderRadius: radius.full,
                paddingVertical: spacing.md,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: spacing.xs,
                opacity: isSaving || isSaved ? 0.6 : 1,
              })}
            >
              <Text variant="button" style={{ color: colors.onPrimary }}>
                {isSaving ? 'Đang lưu...' : isSaved ? 'Đã lưu' : 'Lưu lịch trình'}
              </Text>
              <Ionicons name="heart" size={16} color={colors.onPrimary} />
            </Pressable>
          </>
        )}
      </View>
    </Screen>
  );
}
