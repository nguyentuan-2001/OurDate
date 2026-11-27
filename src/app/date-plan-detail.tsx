import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Pressable, View } from 'react-native';

import { Button, Card, ErrorState, Input, Loading, Screen, Text } from '@/components/ui';
import {
  getDatePlanDetail,
  subscribeToDatePlanDetail,
  updateDatePlanNotes,
  updateDatePlanStatus,
  type DatePlanDetail,
  type DatePlanStatus,
} from '@/features/planner/datePlans';
import { useTheme } from '@/hooks/use-theme';
import { formatVnd } from '@/utils/format';

const OPEN_STATUSES: DatePlanStatus[] = ['draft', 'pending_confirmation', 'confirmed'];

const STATUS_LABEL: Record<DatePlanStatus, string> = {
  draft: 'Nháp',
  pending_confirmation: 'Chờ xác nhận',
  confirmed: 'Sắp tới',
  completed: 'Đã hoàn thành',
  cancelled: 'Đã huỷ',
};

const TRANSPORT_MODE_LABELS: Record<string, string> = {
  DRIVE: 'ô tô',
  TWO_WHEELER: 'xe máy',
  WALK: 'đi bộ',
  TRANSIT: 'phương tiện công cộng',
};

function formatDateTimeVi(iso: string): string {
  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${date.getFullYear()} · ${hours}:${minutes}`;
}

function formatTimeVi(iso: string | null): string {
  if (!iso) return '--:--';
  const date = new Date(iso);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function formatDistanceKm(meters: number | null): string {
  if (meters === null) return '';
  return `${(meters / 1000).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} km`;
}

export default function DatePlanDetailScreen() {
  const { colors, spacing } = useTheme();
  const params = useLocalSearchParams<{ id?: string }>();
  const [plan, setPlan] = useState<DatePlanDetail | null>(null);
  const [loadState, setLoadState] = useState<'loading' | 'idle' | 'error'>('loading');
  const [loadError, setLoadError] = useState<string | undefined>();
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | undefined>();
  const [notesDraft, setNotesDraft] = useState('');
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [isSavingNotes, setIsSavingNotes] = useState(false);
  const [notesError, setNotesError] = useState<string | undefined>();

  const refresh = useCallback(async () => {
    if (!params.id) {
      setLoadState('error');
      setLoadError('Không có lịch trình để hiển thị.');
      return;
    }
    setLoadState('loading');
    const result = await getDatePlanDetail(params.id);
    if (!result.plan) {
      setLoadError(result.error);
      setLoadState('error');
      return;
    }
    setPlan(result.plan);
    setLoadState('idle');
  }, [params.id]);

  useEffect(() => {
    queueMicrotask(() => {
      refresh();
    });
  }, [refresh]);

  useEffect(() => {
    if (!params.id) return;
    const unsubscribe = subscribeToDatePlanDetail(params.id, refresh);
    return unsubscribe;
  }, [params.id, refresh]);

  // Không ghi đè bản nháp ghi chú đang gõ dở khi dữ liệu tự tải lại (ví dụ
  // do Realtime nhận thay đổi khác từ người yêu) — chỉ đồng bộ lại khi
  // không đang chỉnh sửa, đúng yêu cầu blueprint "không âm thầm ghi đè".
  useEffect(() => {
    queueMicrotask(() => {
      if (!isEditingNotes) {
        setNotesDraft(plan?.notes ?? '');
      }
    });
  }, [plan, isEditingNotes]);

  async function handleChangeStatus(status: DatePlanStatus) {
    if (!params.id) return;
    setStatusError(undefined);
    setIsUpdatingStatus(true);
    const result = await updateDatePlanStatus(params.id, status);
    setIsUpdatingStatus(false);
    if (result.error) {
      setStatusError(result.error);
      return;
    }
    await refresh();
  }

  function confirmCancel() {
    Alert.alert('Huỷ lịch trình', 'Bạn có chắc muốn huỷ lịch trình này?', [
      { text: 'Không', style: 'cancel' },
      { text: 'Huỷ lịch trình', style: 'destructive', onPress: () => handleChangeStatus('cancelled') },
    ]);
  }

  async function handleSaveNotes() {
    if (!params.id) return;
    setNotesError(undefined);
    setIsSavingNotes(true);
    const result = await updateDatePlanNotes(params.id, notesDraft);
    setIsSavingNotes(false);
    if (result.error) {
      setNotesError(result.error);
      return;
    }
    setIsEditingNotes(false);
    await refresh();
  }

  function handleCancelEditNotes() {
    setNotesDraft(plan?.notes ?? '');
    setIsEditingNotes(false);
    setNotesError(undefined);
  }

  return (
    <Screen scroll={loadState === 'idle'}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingTop: spacing.xxl }}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text variant="title" style={{ flex: 1 }} numberOfLines={1}>
          {plan?.title ?? 'Lịch trình'}
        </Text>
      </View>

      {loadState === 'loading' ? (
        <Loading />
      ) : loadState === 'error' || !plan ? (
        <ErrorState title="Không tải được lịch trình" description={loadError} onRetry={refresh} />
      ) : (
        <View style={{ gap: spacing.lg, marginTop: spacing.lg }}>
          <Card style={{ gap: spacing.xs }}>
            <Text variant="caption" color="textSecondary">
              {formatDateTimeVi(plan.startsAt)}
              {plan.endsAt ? ` – ${formatTimeVi(plan.endsAt)}` : ''}
            </Text>
            <Text variant="bodySmall" color="textSecondary">
              {TRANSPORT_MODE_LABELS[plan.transportMode] ?? plan.transportMode}
              {plan.budgetVnd ? ` · Ngân sách dự kiến ${formatVnd(plan.budgetVnd)}đ` : ''}
            </Text>
            <Text variant="caption" color={plan.status === 'cancelled' ? 'danger' : 'success'}>
              {STATUS_LABEL[plan.status]}
            </Text>
          </Card>

          <View style={{ gap: spacing.md }}>
            {plan.stops.map((stop) => (
              <View key={stop.id} style={{ flexDirection: 'row', gap: spacing.md }}>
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
                    {formatTimeVi(stop.startsAt)} – {formatTimeVi(stop.endsAt)}
                    {stop.travelFromPreviousMinutes !== null
                      ? ` · di chuyển ${stop.travelFromPreviousMinutes} phút (${formatDistanceKm(stop.distanceFromPreviousM)})`
                      : ''}
                  </Text>
                  <Text variant="bodyMedium" numberOfLines={1}>
                    {stop.placeName}
                  </Text>
                  {stop.placeAddress ? (
                    <Text variant="caption" color="textSecondary" numberOfLines={2}>
                      {stop.placeAddress}
                    </Text>
                  ) : null}
                  {stop.notes ? (
                    <Text variant="caption" color="textSecondary">
                      {stop.notes}
                    </Text>
                  ) : null}
                </View>
              </View>
            ))}
          </View>

          <Card style={{ gap: spacing.sm }}>
            <Text variant="bodySmall" color="textSecondary">
              Ghi chú
            </Text>
            {isEditingNotes ? (
              <>
                <Input
                  placeholder="Cảm nhận, lưu ý về buổi hẹn này..."
                  value={notesDraft}
                  onChangeText={setNotesDraft}
                  multiline
                  numberOfLines={3}
                  errorText={notesError}
                  maxLength={2000}
                />
                <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                  <View style={{ flex: 1 }}>
                    <Button
                      label="Huỷ"
                      variant="ghost"
                      onPress={handleCancelEditNotes}
                      disabled={isSavingNotes}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Button label="Lưu ghi chú" onPress={handleSaveNotes} disabled={isSavingNotes} />
                  </View>
                </View>
              </>
            ) : (
              <>
                <Text variant="bodyMedium" color={plan.notes ? 'textPrimary' : 'textSecondary'}>
                  {plan.notes || 'Chưa có ghi chú nào.'}
                </Text>
                <Button label="Sửa ghi chú" variant="ghost" onPress={() => setIsEditingNotes(true)} />
              </>
            )}
          </Card>

          {statusError ? (
            <Text variant="caption" color="danger">
              {statusError}
            </Text>
          ) : null}

          {OPEN_STATUSES.includes(plan.status) ? (
            <View style={{ gap: spacing.sm }}>
              <Button
                label="Đánh dấu đã hoàn thành"
                onPress={() => handleChangeStatus('completed')}
                disabled={isUpdatingStatus}
              />
              <Button label="Huỷ lịch trình" variant="ghost" onPress={confirmCancel} disabled={isUpdatingStatus} />
            </View>
          ) : (
            <Text variant="caption" color="textSecondary">
              Lịch trình đã lưu — chưa hỗ trợ chỉnh sửa lại nội dung tại màn này.
            </Text>
          )}
        </View>
      )}
    </Screen>
  );
}
