import { useCallback, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import SpotVideo from '@/components/SpotVideo';
import { getSpot } from '@/lib/storage';
import type { RootStackScreenProps } from '@/navigation/types';
import type { Spot } from '@/types';

export default function SpotDetailScreen({ route }: RootStackScreenProps<'SpotDetail'>) {
  const { id } = route.params;
  const [spot, setSpot] = useState<Spot | undefined | null>(undefined);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getSpot(id).then((found) => {
        if (active) setSpot(found ?? null);
      });
      return () => {
        active = false;
      };
    }, [id]),
  );

  if (spot === undefined) {
    return <View style={styles.center} />;
  }

  if (spot === null) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Spot not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.name}>{spot.name}</Text>
      {spot.description ? <Text style={styles.description}>{spot.description}</Text> : null}
      <Text style={styles.coords}>
        {spot.latitude.toFixed(4)}, {spot.longitude.toFixed(4)}
      </Text>

      {spot.media.length === 0 ? (
        <Text style={styles.muted}>No photos or videos yet.</Text>
      ) : (
        <View style={styles.mediaList}>
          {spot.media.map((item, index) =>
            item.type === 'image' ? (
              <Image
                key={`${item.uri}-${index}`}
                source={{ uri: item.uri }}
                style={styles.image}
                resizeMode="cover"
              />
            ) : (
              <SpotVideo key={`${item.uri}-${index}`} uri={item.uri} />
            ),
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    gap: 10,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
  },
  description: {
    fontSize: 16,
    color: '#333',
  },
  coords: {
    fontSize: 14,
    color: '#777',
  },
  muted: {
    fontSize: 14,
    color: '#888',
    marginTop: 8,
  },
  mediaList: {
    gap: 12,
    marginTop: 8,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    backgroundColor: '#ddd',
  },
});
