import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';

import { Card, EmptyState, ErrorState, Loading, Screen, Text } from '@/components/ui';
import { useCouple } from '@/features/couple/CoupleProvider';
import {
  listDatePlans,
  subscribeToDatePlanList,
  type DatePlanSummary,
  type DatePlanStatus,
} from '@/features/planner/datePlans';
import { useTheme } from '@/hooks/use-theme';

const WEEKDAY_LABELS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

function buildMonthGrid(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayIndex = (firstDay.getDay() + 6) % 7;
  const cells: (number | null)[] = Array(mondayIndex).fill(null);
  for (let day = 1; day <= daysInMonth; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

const STATUS_LABEL: Record<DatePlanStatus, string> = {
  draft: 'Nháp',
  pending_confirmation: 'Chờ xác nhận',
  confirmed: 'Sắp tới',
  completed: 'Đã hoàn thành',
  cancelled: 'Đã huỷ',
};

function formatDateVi(iso: string): string {
  const date = new Date(iso);
  return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
}

function formatTimeVi(iso: string): string {
  const date = new Date(iso);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export default function DatesScreen() {
  const { colors, spacing, radius } = useTheme();
  const { couple } = useCouple();
  const [segment, setSegment] = useState<'upcoming' | 'past'>('upcoming');
  const [displayedMonth, setDisplayedMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [plans, setPlans] = useState<DatePlanSummary[]>([]);
  const [loadState, setLoadState] = useState<'loading' | 'idle' | 'error'>('loading');
  const [loadError, setLoadError] = useState<string | undefined>();

  const refresh = useCallback(async () => {
    if (!couple) {
      setPlans([]);
      setLoadState('idle');
      return;
    }
    setLoadState('loading');
    const result = await listDatePlans(couple.id);
    if (result.error) {
      setLoadError(result.error);
      setLoadState('error');
      return;
    }
    setPlans(result.plans ?? []);
    setLoadState('idle');
  }, [couple]);

  useEffect(() => {
    queueMicrotask(() => {
      refresh();
    });
  }, [refresh]);

  useEffect(() => {
    if (!couple) return;
    const unsubscribe = subscribeToDatePlanList(couple.id, refresh);
    return unsubscribe;
  }, [couple, refresh]);

  const now = useMemo(() => new Date(), []);
  // M7-006: "đã qua" gồm lịch trình đã đổi trạng thái hoàn thành/huỷ (dù
  // chưa tới giờ hẹn), HOẶC đã quá giờ bắt đầu — kết hợp cả hai tiêu chí
  // theo đúng ghi chú cần xem lại ở mục 12 sau khi M7-005 có hành động đổi
  // trạng thái thật.
  const isPast = (plan: DatePlanSummary) =>
    plan.status === 'completed' || plan.status === 'cancelled' || new Date(plan.startsAt) < now;
  const upcoming = plans.filter((plan) => !isPast(plan));
  const past = plans.filter(isPast);
  const results = segment === 'upcoming' ? upcoming : past;

  const markedDays = useMemo(
    () => new Set(plans.map((plan) => new Date(plan.startsAt).getDate())),
    [plans],
  );
  const grid = buildMonthGrid(displayedMonth.getFullYear(), displayedMonth.getMonth());

  function changeMonth(delta: number) {
    setDisplayedMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1));
  }

  return (
    <Screen>
      <View style={{ gap: spacing.lg, flex: 1 }}>
        <View style={{ gap: spacing.xs }}>
          <Text variant="title">Lịch hẹn ♡</Text>
          <Text variant="caption" color="textSecondary">
            Lịch trình thật đã lưu từ tab AI Date
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            backgroundColor: colors.surfaceSecondary,
            borderRadius: radius.full,
            padding: 4,
          }}
        >
          {(['upcoming', 'past'] as const).map((key) => (
            <Pressable
              key={key}
              onPress={() => setSegment(key)}
              style={{
                flex: 1,
                paddingVertical: spacing.sm,
                borderRadius: radius.full,
                backgroundColor: segment === key ? colors.surface : 'transparent',
                alignItems: 'center',
              }}
            >
              <Text variant="bodySmall" color={segment === key ? 'primary' : 'textSecondary'}>
                {key === 'upcoming' ? 'Lịch của chúng ta' : 'Đã qua'}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Pressable onPress={() => changeMonth(-1)} hitSlop={8}>
              <Ionicons name="chevron-back" size={16} color={colors.textPrimary} />
            </Pressable>
            <Text variant="bodyMedium">
              Tháng {displayedMonth.getMonth() + 1}, {displayedMonth.getFullYear()}
            </Text>
            <Pressable onPress={() => changeMonth(1)} hitSlop={8}>
              <Ionicons name="chevron-forward" size={16} color={colors.textPrimary} />
            </Pressable>
          </View>

          <View style={{ flexDirection: 'row' }}>
            {WEEKDAY_LABELS.map((label) => (
              <Text
                key={label}
                variant="caption"
                color="textSecondary"
                style={{ flex: 1, textAlign: 'center' }}
              >
                {label}
              </Text>
            ))}
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {grid.map((day, index) => {
              const isMarked = day !== null && markedDays.has(day);
              return (
                <View key={index} style={{ width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 4 }}>
                  {day !== null ? (
                    <View style={{ width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' }}>
                      <Text variant="bodySmall" color="textPrimary">
                        {day}
                      </Text>
                      {isMarked ? (
                        <View
                          style={{
                            position: 'absolute',
                            bottom: 1,
                            width: 4,
                            height: 4,
                            borderRadius: 2,
                            backgroundColor: colors.primary,
                          }}
                        />
                      ) : null}
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>
        </View>

        {loadState === 'loading' ? (
          <Loading />
        ) : loadState === 'error' ? (
          <ErrorState title="Không tải được lịch hẹn" description={loadError} onRetry={refresh} />
        ) : (
          <FlatList
            data={results}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ gap: spacing.sm, paddingBottom: spacing.xxxl }}
            ListEmptyComponent={
              <EmptyState
                icon="calendar-outline"
                title="Không có lịch hẹn nào"
                description="Lịch trình bạn tạo và lưu ở tab AI Date sẽ xuất hiện tại đây."
              />
            }
            renderItem={({ item }) => (
              <Pressable onPress={() => router.push({ pathname: '/date-plan-detail', params: { id: item.id } })}>
                <Card style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: radius.md,
                      backgroundColor: colors.primarySoft,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons
                      name={item.status === 'cancelled' ? 'close-circle-outline' : 'heart'}
                      size={18}
                      color={colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text variant="bodyMedium">{item.title} ♡</Text>
                    <Text variant="caption" color="textSecondary">
                      {formatDateVi(item.startsAt)} {formatTimeVi(item.startsAt)} · {item.stopCount} địa điểm
                    </Text>
                    <Text variant="caption" color={item.status === 'cancelled' ? 'danger' : 'success'}>
                      {STATUS_LABEL[item.status]}
                    </Text>
                    {item.notes ? (
                      <Text variant="caption" color="textSecondary" numberOfLines={1}>
                        ♡ {item.notes}
                      </Text>
                    ) : null}
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={colors.primary} />
                </Card>
              </Pressable>
            )}
          />
        )}
      </View>

      <Pressable
        onPress={() => router.push('/planner')}
        style={({ pressed }) => ({
          position: 'absolute',
          right: spacing.lg,
          bottom: spacing.xxl,
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: pressed ? colors.primaryPressed : colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: colors.primary,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.4,
          shadowRadius: 12,
          elevation: 4,
        })}
      >
        <Ionicons name="add" size={26} color={colors.onPrimary} />
      </Pressable>
    </Screen>
  );
}
