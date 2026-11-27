import { render, screen } from '@testing-library/react-native';
import type { ReactElement } from 'react';

import { AuthProvider } from '@/features/auth/AuthProvider';
import { CoupleProvider } from '@/features/couple/CoupleProvider';
import { CurrentLocationProvider } from '@/features/places/useCurrentLocation';
import { PreferencesProvider } from '@/features/preferences/PreferencesProvider';

import DatesScreen from '../(tabs)/dates';
import ExploreScreen from '../(tabs)/explore';
import HomeScreen from '../(tabs)/index';
import MemoriesScreen from '../(tabs)/memories';
import PlannerScreen from '../(tabs)/planner';
import DatePlanDetailScreen from '../date-plan-detail';
import ItineraryResultScreen from '../itinerary-result';
import CreateCoupleScreen from '../(onboarding)/create-couple';
import OnboardingChoiceScreen from '../(onboarding)/index';
import JoinCoupleScreen from '../(onboarding)/join-couple';
import PlaceDetailScreen from '../place-detail';
import PreferencesScreen from '../preferences';
import PrivatePlacesScreen from '../private-places';

function withProviders(ui: ReactElement) {
  return (
    <AuthProvider>
      <CoupleProvider>
        <PreferencesProvider>
          <CurrentLocationProvider>{ui}</CurrentLocationProvider>
        </PreferencesProvider>
      </CoupleProvider>
    </AuthProvider>
  );
}

describe('Screen smoke tests (render without crashing, after UI redesign)', () => {
  it('Home renders key content', async () => {
    await render(withProviders(<HomeScreen />));
    expect(screen.getByText('Our Date ♡')).toBeTruthy();
    expect(screen.getByText('Lên kế hoạch hẹn hò')).toBeTruthy();
  });

  it('Planner renders key content', async () => {
    await render(withProviders(<PlannerScreen />));
    expect(screen.getByText('AI Date Planner ✨')).toBeTruthy();
    expect(screen.getByText('Tạo lịch trình ✨')).toBeTruthy();
  });

  it('ItineraryResult renders empty state without a generated plan', async () => {
    await render(withProviders(<ItineraryResultScreen />));
    expect(screen.getByText('Chưa có lịch trình nào')).toBeTruthy();
  });

  it('Explore renders key content', async () => {
    await render(withProviders(<ExploreScreen />));
    expect(screen.getByText('Khám phá ♡')).toBeTruthy();
    expect(screen.getByText('Gần bạn nhất')).toBeTruthy();
  });

  it('Dates renders key content', async () => {
    await render(withProviders(<DatesScreen />));
    expect(screen.getByText('Lịch hẹn ♡')).toBeTruthy();
    expect(screen.getByText('Lịch của chúng ta')).toBeTruthy();
  });

  it('Memories renders key content', async () => {
    await render(<MemoriesScreen />);
    expect(screen.getByText('Kỷ niệm ♡')).toBeTruthy();
    expect(screen.getByText('Timeline')).toBeTruthy();
  });

  it('Onboarding choice renders key content', async () => {
    await render(withProviders(<OnboardingChoiceScreen />));
    expect(screen.getByText('Our Date ♡')).toBeTruthy();
    expect(screen.getByText('Tạo không gian của chúng ta')).toBeTruthy();
    expect(screen.getByText('Tôi có mã mời')).toBeTruthy();
  });

  it('CreateCouple renders key content', async () => {
    await render(withProviders(<CreateCoupleScreen />));
    expect(screen.getByText('Đặt tên không gian ♡')).toBeTruthy();
  });

  it('JoinCouple renders key content', async () => {
    await render(withProviders(<JoinCoupleScreen />));
    expect(screen.getByText('Nhập mã mời ♡')).toBeTruthy();
  });

  it('PrivatePlaces renders key content', async () => {
    await render(withProviders(<PrivatePlacesScreen />));
    expect(screen.getByText('Địa chỉ riêng tư')).toBeTruthy();
  });

  it('Preferences renders key content', async () => {
    await render(withProviders(<PreferencesScreen />));
    expect(screen.getByText('Sở thích & lịch trình')).toBeTruthy();
  });

  it('PlaceDetail renders without a place param', async () => {
    await render(withProviders(<PlaceDetailScreen />));
    expect(screen.getByText('Không có dữ liệu địa điểm.')).toBeTruthy();
  });

  it('DatePlanDetail renders error state without an id param', async () => {
    await render(withProviders(<DatePlanDetailScreen />));
    expect(screen.getByText('Không tải được lịch trình')).toBeTruthy();
  });
});
