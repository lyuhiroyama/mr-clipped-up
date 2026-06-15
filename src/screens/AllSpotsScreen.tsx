import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { getSpots } from '@/lib/storage';
import type { RootStackScreenProps } from '@/navigation/types';
import type { Spot } from '@/types';

export default function AllSpotsScreen({ navigation }: RootStackScreenProps<'AllSpots'>) {
  const [spots, setSpots] = useState<Spot[]>([]);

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

  if (spots.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No spots yet. Add one from the map.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={spots}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.list}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <Pressable
          style={styles.row}
          onPress={() => navigation.navigate('SpotDetail', { id: item.id })}
        >
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.meta}>
            {item.media.length} item{item.media.length === 1 ? '' : 's'}
          </Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 8,
  },
  row: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  name: {
    fontSize: 17,
    fontWeight: '600',
    color: '#111',
  },
  meta: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginLeft: 20,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
  },
});
