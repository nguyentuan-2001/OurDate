import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Switch, View } from 'react-native';

import { CatHeartIllustration } from '@/components/illustrations/CatHeartIllustration';
import { Button, Chip, FieldCard, Input, Screen, Text } from '@/components/ui';
import { interestOptions, transportOptions } from '@/constants/mock-data';
import { geocodeAddress } from '@/features/places/placesSearch';
import { useCurrentLocation } from '@/features/places/useCurrentLocation';
import { generateItinerary, type GeoPoint } from '@/features/planner/generateItinerary';
import { usePreferences, type TransportMode } from '@/features/preferences/PreferencesProvider';
import { useTheme } from '@/hooks/use-theme';
import { parseVietnameseDate } from '@/utils/datetime';
import { formatVnd } from '@/utils/format';

const CURRENT_LOCATION_OPTION_ID = null;
const CURRENT_LOCATION_LABEL = 'Vị trí hiện tại';

export default function PlannerScreen() {
  const { colors, spacing } = useTheme();
  const { privatePlaces, preferences, isLoading: isLoadingPreferences } = usePreferences();
  const currentLocation = useCurrentLocation();

  const [date, setDate] = useState('08/11/2026');
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('20:00');
  const [budget, setBudget] = useState('500.000đ');
  const [radiusKm, setRadiusKm] = useState('15');
  const [transportMode, setTransportMode] = useState<TransportMode>('TWO_WHEELER');
  const [startPointId, setStartPointId] = useState<string | null>(CURRENT_LOCATION_OPTION_ID);
  const [pickupPartnerFirst, setPickupPartnerFirst] = useState(false);
  const [pickupAddress, setPickupAddress] = useState('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['food']);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (isLoadingPreferences) return;
    queueMicrotask(() => {
      setRadiusKm(String(preferences.radiusKm));
      setTransportMode(preferences.transportMode);
      if (preferences.budgetVnd) {
        setBudget(`${formatVnd(preferences.budgetVnd)}đ`);
      }
    });
    // Chỉ nạp giá trị mặc định một lần sau khi tải xong, tránh ghi đè lúc người dùng đang chỉnh sửa form.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoadingPreferences]);

  const startPointOptions = [
    { id: CURRENT_LOCATION_OPTION_ID, label: CURRENT_LOCATION_LABEL },
    ...privatePlaces.map((place) => ({ id: place.id, label: place.label })),
  ];

  function toggleInterest(value: string) {
    setSelectedInterests((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value],
    );
  }

  async function resolveStartPoint(): Promise<{ point?: GeoPoint; error?: string }> {
    if (startPointId === CURRENT_LOCATION_OPTION_ID) {
      if (currentLocation.status !== 'granted' || currentLocation.latitude === null || currentLocation.longitude === null) {
        return { error: currentLocation.errorMessage ?? 'Chưa xác định được vị trí hiện tại, vui lòng thử lại.' };
      }
      return { point: { latitude: currentLocation.latitude, longitude: currentLocation.longitude } };
    }
    const place = privatePlaces.find((item) => item.id === startPointId);
    if (!place) {
      return { error: 'Không tìm thấy điểm bắt đầu đã chọn.' };
    }
    const geocoded = await geocodeAddress(place.address);
    if (!geocoded.result) {
      return { error: `Không xác định được toạ độ cho "${place.label}": ${geocoded.error}` };
    }
    return { point: { latitude: geocoded.result.latitude, longitude: geocoded.result.longitude } };
  }

  async function handleSubmit() {
    const parsedDate = parseVietnameseDate(date);
    if (!parsedDate) {
      setError('Ngày đi không hợp lệ, vui lòng nhập theo định dạng ngày/tháng/năm (ví dụ 08/11/2026).');
      return;
    }
    if (!startTime.trim() || !endTime.trim()) {
      setError('Vui lòng nhập giờ bắt đầu và giờ kết thúc.');
      return;
    }
    if (selectedInterests.length === 0) {
      setError('Vui lòng chọn ít nhất một sở thích.');
      return;
    }
    if (pickupPartnerFirst && !pickupAddress.trim()) {
      setError('Vui lòng nhập địa chỉ đón người yêu, hoặc tắt tuỳ chọn "Đón người yêu trước".');
      return;
    }

    setError(undefined);
    setIsGenerating(true);

    const startResolution = await resolveStartPoint();
    if (!startResolution.point) {
      setIsGenerating(false);
      setError(startResolution.error);
      return;
    }

    let pickupPoint: GeoPoint | null = null;
    if (pickupPartnerFirst) {
      const geocoded = await geocodeAddress(pickupAddress);
      if (!geocoded.result) {
        setIsGenerating(false);
        setError(`Không xác định được địa chỉ đón người yêu: ${geocoded.error}`);
        return;
      }
      pickupPoint = { latitude: geocoded.result.latitude, longitude: geocoded.result.longitude };
    }

    const radiusKmValue = Number(radiusKm);
    const { itinerary, error: generateError } = await generateItinerary(
      {
        startTime,
        endTime,
        transportMode,
        radiusKm: radiusKmValue,
        interests: selectedInterests,
        avoid: preferences.avoidPreferences,
      },
      startResolution.point,
      pickupPoint,
    );

    setIsGenerating(false);

    if (!itinerary) {
      setError(generateError ?? 'Không tạo được lịch trình, vui lòng thử lại.');
      return;
    }

    router.push({
      pathname: '/itinerary-result',
      params: {
        itinerary: JSON.stringify(itinerary),
        meta: JSON.stringify({
          date,
          parsedDate,
          startTime,
          endTime,
          transportMode,
          budget,
          radiusKm: radiusKmValue,
          interests: selectedInterests,
          avoid: preferences.avoidPreferences,
          pickupPartnerFirst,
          originType: startPointId === CURRENT_LOCATION_OPTION_ID ? 'current_location' : 'private_location',
          originPrivateLocationId: startPointId,
          startPoint: startResolution.point,
        }),
      },
    });
  }

  const transportIcon =
    transportOptions.find((option) => option.value === transportMode)?.icon ?? 'car-outline';
  const transportLabel = transportOptions.find((option) => option.value === transportMode)?.label ?? '';

  return (
    <Screen scroll>
      <View style={{ gap: spacing.lg }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{ flex: 1, paddingRight: spacing.md }}>
            <Text variant="display">AI Date Planner ✨</Text>
            <Text variant="bodySmall" color="textSecondary" style={{ marginTop: spacing.xs }}>
              Để Our Date lên kế hoạch hẹn hò hoàn hảo cho hai bạn nhé! ♡
            </Text>
          </View>
          <CatHeartIllustration />
        </View>

        <View style={{ gap: spacing.sm }}>
          <FieldCard icon="calendar-outline" label="Ngày đi" value={date} onChangeText={setDate} />
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <View style={{ flex: 1 }}>
              <FieldCard
                icon="time-outline"
                label="Giờ bắt đầu"
                value={startTime}
                onChangeText={setStartTime}
              />
            </View>
            <View style={{ flex: 1 }}>
              <FieldCard icon="time-outline" label="Giờ kết thúc" value={endTime} onChangeText={setEndTime} />
            </View>
          </View>
          <FieldCard
            icon="cash-outline"
            label="Ngân sách"
            value={budget}
            onChangeText={setBudget}
            keyboardType="numeric"
          />
          <FieldCard
            icon="locate-outline"
            label="Bán kính khám phá (km)"
            value={radiusKm}
            onChangeText={setRadiusKm}
            keyboardType="numeric"
          />
          <FieldCard
            icon={transportIcon}
            label="Phương tiện (chạm để đổi)"
            value={transportLabel}
            onPress={() => {
              const currentIndex = transportOptions.findIndex((option) => option.value === transportMode);
              const next = transportOptions[(currentIndex + 1) % transportOptions.length];
              setTransportMode(next.value);
            }}
          />
        </View>

        <View style={{ gap: spacing.sm }}>
          <Text variant="bodyMedium">
            Sở thích{' '}
            <Text variant="caption" color="textSecondary">
              (chọn nhiều)
            </Text>
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            {interestOptions.map((interest) => (
              <Chip
                key={interest.value}
                icon={interest.icon}
                label={interest.label}
                selected={selectedInterests.includes(interest.value)}
                onPress={() => toggleInterest(interest.value)}
              />
            ))}
          </View>
        </View>

        <View style={{ gap: spacing.sm }}>
          <Text variant="caption" color="textSecondary">
            Điểm bắt đầu
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            {startPointOptions.map((option) => (
              <Chip
                key={option.id ?? CURRENT_LOCATION_LABEL}
                label={option.label}
                selected={startPointId === option.id}
                onPress={() => setStartPointId(option.id)}
              />
            ))}
          </View>
          {privatePlaces.length === 0 ? (
            <Text variant="caption" color="textSecondary">
              Bạn chưa có địa chỉ riêng tư nào — vào Cài đặt → Địa chỉ riêng tư để thêm.
            </Text>
          ) : null}
          {startPointId === CURRENT_LOCATION_OPTION_ID &&
          (currentLocation.status === 'denied' || currentLocation.status === 'error') ? (
            <View style={{ gap: spacing.xs }}>
              <Text variant="caption" color="danger">
                {currentLocation.errorMessage}
              </Text>
              <Button label="Thử lấy vị trí lại" variant="ghost" onPress={currentLocation.retry} />
            </View>
          ) : null}
        </View>

        <View style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, paddingRight: spacing.md }}>
              <Text variant="bodyMedium">Đón người yêu trước</Text>
              <Text variant="caption" color="textSecondary">
                Người tạo lịch trình sẽ đi đón người còn lại trước khi bắt đầu.
              </Text>
            </View>
            <Switch
              value={pickupPartnerFirst}
              onValueChange={setPickupPartnerFirst}
              trackColor={{ false: colors.border, true: colors.primary }}
            />
          </View>
          {pickupPartnerFirst ? (
            <>
              <Input
                label="Địa chỉ đón người yêu"
                placeholder="Ví dụ: 123 Lê Lợi, Quận 1, TP.HCM"
                value={pickupAddress}
                onChangeText={setPickupAddress}
              />
              <Text variant="caption" color="textSecondary">
                Địa chỉ riêng tư hiện chỉ chủ sở hữu mới xem được, nên bạn tự nhập điểm đón ở đây cho lần tạo
                lịch trình này — Our Date không lưu lại hay chia sẻ với ai khác.
              </Text>
            </>
          ) : null}
        </View>

        <Input
          label="Ghi chú (tuỳ chọn)"
          placeholder="Mong muốn thêm, ghi chú cho buổi hẹn..."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={3}
        />
        <Text variant="caption" color="textSecondary">
          Điều cần tránh được lấy từ Cài đặt → Sở thích & lịch trình.
        </Text>

        {error ? (
          <Text variant="caption" color="danger">
            {error}
          </Text>
        ) : null}

        <Button
          label={isGenerating ? 'Đang tạo lịch trình...' : 'Tạo lịch trình ✨'}
          onPress={handleSubmit}
          disabled={isGenerating}
        />

        <Text variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>
          Lịch trình dùng địa điểm thật từ OpenStreetMap và thời gian di chuyển thật/ước tính từ OSRM — phần
          AI diễn giải/gợi ý thêm sẽ có ở bản cập nhật sau.
        </Text>
      </View>
    </Screen>
  );
}
