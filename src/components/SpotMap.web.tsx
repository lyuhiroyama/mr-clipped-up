import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { Spot } from '@/types';

export type LatLng = { latitude: number; longitude: number };

type Props = {
  spots: Spot[];
  selected: LatLng | null;
  onSelectLocation: (coord: LatLng) => void;
};

// react-native-maps is native-only. On web we render a placeholder and seed a
// default location so the rest of the flow (add a spot, list spots) stays
// usable in a browser. The interactive map is verified on iOS/Android.
const DEFAULT_LOCATION: LatLng = { latitude: 37.7749, longitude: -122.4194 };

export default function SpotMap({ spots, selected, onSelectLocation }: Props) {
  useEffect(() => {
    if (!selected) onSelectLocation(DEFAULT_LOCATION);
  }, [selected, onSelectLocation]);

  const point = selected ?? DEFAULT_LOCATION;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Map preview</Text>
      <Text style={styles.subtitle}>
        The interactive map runs on iOS/Android. This web preview stands in for it during
        development.
      </Text>
      <Text style={styles.meta}>Saved spots: {spots.length}</Text>
      <Text style={styles.meta}>
        Selected location: {point.latitude.toFixed(4)}, {point.longitude.toFixed(4)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#eef1f4',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginBottom: 16,
  },
  meta: {
    fontSize: 13,
    color: '#333',
  },
});
