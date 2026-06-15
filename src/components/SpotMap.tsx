import { StyleSheet, View } from 'react-native';
import MapView, { Marker, type Region } from 'react-native-maps';

import type { Spot } from '@/types';

export type LatLng = { latitude: number; longitude: number };

type Props = {
  spots: Spot[];
  selected: LatLng | null;
  onSelectLocation: (coord: LatLng) => void;
};

const DEFAULT_REGION: Region = {
  latitude: 37.7749,
  longitude: -122.4194,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function SpotMap({ spots, selected, onSelectLocation }: Props) {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={DEFAULT_REGION}
        onPress={(e) => onSelectLocation(e.nativeEvent.coordinate)}
      >
        {spots.map((spot) => (
          <Marker
            key={spot.id}
            coordinate={{ latitude: spot.latitude, longitude: spot.longitude }}
            title={spot.name}
            description={spot.description}
          />
        ))}
        {selected ? <Marker coordinate={selected} pinColor="green" title="New spot" /> : null}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
