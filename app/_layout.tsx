import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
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
  );
}
