import { Stack, ThemeProvider } from 'expo-router';
import * as NavigationBar from 'expo-navigation-bar';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider, useAuth } from '@/features/auth/AuthProvider';
import { CoupleProvider, useCouple } from '@/features/couple/CoupleProvider';
import { CurrentLocationProvider } from '@/features/places/useCurrentLocation';
import { PreferencesProvider } from '@/features/preferences/PreferencesProvider';
import { useTheme } from '@/hooks/use-theme';
import { getNavigationTheme } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignores a redundant call when the splash screen was already hidden.
});

function RootNavigator() {
  const { session, isLoading: isAuthLoading } = useAuth();
  const { couple, isLoading: isCoupleLoading } = useCouple();
  const isLoading = isAuthLoading || (!!session && isCoupleLoading);

  useEffect(() => {
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  if (isLoading) {
    return null;
  }

  const navigator = (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session && !!couple}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="private-places" />
        <Stack.Screen name="preferences" />
        <Stack.Screen name="place-detail" />
        <Stack.Screen name="itinerary-result" options={{ presentation: 'card' }} />
        <Stack.Screen name="date-plan-detail" />
      </Stack.Protected>
      <Stack.Protected guard={!!session && !couple}>
        <Stack.Screen name="(onboarding)" />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );

  // Chỉ xin quyền vị trí/GPS khi đã đăng nhập + đã ghép Couple (tránh hỏi
  // quyền vị trí quá sớm lúc còn ở màn đăng nhập/onboarding).
  if (session && couple) {
    return <CurrentLocationProvider>{navigator}</CurrentLocationProvider>;
  }
  return navigator;
}

export default function RootLayout() {
  const { colors, scheme } = useTheme();

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background);
    if (Platform.OS === 'android') {
      // SDK hiện tại không còn API đổi màu nền thanh điều hướng (Android bắt buộc
      // edge-to-edge, thanh điều hướng luôn trong suốt) — chỉ còn chỉnh được màu icon.
      NavigationBar.setStyle(scheme === 'dark' ? 'light' : 'dark');
    }
  }, [colors.background, scheme]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider value={getNavigationTheme(scheme)}>
          <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
          <AuthProvider>
            <CoupleProvider>
              <PreferencesProvider>
                <RootNavigator />
              </PreferencesProvider>
            </CoupleProvider>
          </AuthProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
