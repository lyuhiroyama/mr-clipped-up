import { useCallback, useLayoutEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import HamburgerMenu from '@/components/HamburgerMenu';
import SpotMap, { type LatLng } from '@/components/SpotMap';
import { getSpots } from '@/lib/storage';
import type { RootStackScreenProps } from '@/navigation/types';
import type { Spot } from '@/types';

const DEFAULT_LOCATION: LatLng = { latitude: 37.7749, longitude: -122.4194 };

export default function MapScreen({ navigation }: RootStackScreenProps<'Map'>) {
  const [spots, setSpots] = useState<Spot[]>([]);
  const [selected, setSelected] = useState<LatLng | null>(null);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getSpots().then((loaded) => {
        if (active) setSpots(loaded);
      });
      return () => {
        active = false;
      };
    }, []),
  );

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <HamburgerMenu
          items={[{ label: 'See all spots', onPress: () => navigation.navigate('AllSpots') }]}
        />
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <SpotMap spots={spots} selected={selected} onSelectLocation={setSelected} />

      <Pressable
        accessibilityRole="button"
        style={styles.fab}
        onPress={() => navigation.navigate('AddSpot', selected ?? DEFAULT_LOCATION)}
      >
        <Text style={styles.fabText}>+ Add a spot</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  fab: {
    position: 'absolute',
    bottom: 28,
    alignSelf: 'center',
    backgroundColor: '#111',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 28,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  fabText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
