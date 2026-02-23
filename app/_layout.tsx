import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen 
          name="track-cycle" 
          options={{ 
            title: 'Track Cycle',
            headerStyle: { backgroundColor: '#10B981' },
            headerTintColor: '#FFFFFF'
          }} 
        />
      </Stack>
    </SafeAreaProvider>
  );
}
