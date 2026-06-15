import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AddSpotScreen from '@/screens/AddSpotScreen';
import AllSpotsScreen from '@/screens/AllSpotsScreen';
import MapScreen from '@/screens/MapScreen';
import SpotDetailScreen from '@/screens/SpotDetailScreen';
import type { RootStackParamList } from '@/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Map">
          <Stack.Screen name="Map" component={MapScreen} options={{ title: 'Mr. Clipped Up' }} />
          <Stack.Screen
            name="AddSpot"
            component={AddSpotScreen}
            options={{ title: 'Add a spot' }}
          />
          <Stack.Screen
            name="AllSpots"
            component={AllSpotsScreen}
            options={{ title: 'All spots' }}
          />
          <Stack.Screen
            name="SpotDetail"
            component={SpotDetailScreen}
            options={{ title: 'Spot' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
