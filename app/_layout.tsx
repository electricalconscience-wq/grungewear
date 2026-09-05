import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppStateProvider } from '@/context/AppStateContext';
import { colors } from '@/theme';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppStateProvider>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: colors.charcoal900 },
              headerTintColor: colors.cream,
              headerTitleStyle: { fontWeight: '700' },
              headerShadowVisible: false,
              headerBackTitle: '',
              contentStyle: { backgroundColor: colors.charcoal900 },
            }}
          >
            <Stack.Screen name="onboarding" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="body-profile" options={{ title: 'Body Profile' }} />
            <Stack.Screen name="add-listing" options={{ title: 'Add a Listing' }} />
            <Stack.Screen name="try-on" options={{ title: 'Try-On Studio' }} />
            <Stack.Screen
              name="closet/add-item"
              options={{ title: 'Add to Closet', presentation: 'modal' }}
            />
            <Stack.Screen name="comparison/[id]" options={{ title: 'Compare Looks' }} />
            <Stack.Screen name="generation/[id]" options={{ title: 'Look' }} />
          </Stack>
        </AppStateProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
