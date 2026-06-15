import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { addSpot } from '@/lib/storage';
import type { RootStackScreenProps } from '@/navigation/types';
import type { MediaItem } from '@/types';

export default function AddSpotScreen({ navigation, route }: RootStackScreenProps<'AddSpot'>) {
  const { latitude, longitude } = route.params;
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [saving, setSaving] = useState(false);

  async function pickMedia() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Allow photo library access to attach media.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsMultipleSelection: true,
      quality: 0.8,
    });
    if (result.canceled) return;
    const picked: MediaItem[] = result.assets.map((asset) => ({
      uri: asset.uri,
      type: asset.type === 'video' ? 'video' : 'image',
    }));
    setMedia((prev) => [...prev, ...picked]);
  }

  async function save() {
    const trimmed = name.trim();
    if (!trimmed) {
      Alert.alert('Name required', 'Please give this spot a name.');
      return;
    }
    setSaving(true);
    try {
      await addSpot({
        name: trimmed,
        description: description.trim(),
        latitude,
        longitude,
        media,
      });
      navigation.navigate('Map');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.label}>Spot name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Courthouse ledges"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="What's the spot like?"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Location</Text>
      <Text style={styles.coords}>
        {latitude.toFixed(4)}, {longitude.toFixed(4)}
      </Text>

      <Text style={styles.label}>Photos & videos</Text>
      <Pressable style={styles.secondaryButton} onPress={pickMedia}>
        <Text style={styles.secondaryButtonText}>+ Add photos / videos</Text>
      </Pressable>

      {media.length > 0 ? (
        <View style={styles.previewRow}>
          {media.map((item, index) => (
            <View key={`${item.uri}-${index}`} style={styles.preview}>
              {item.type === 'image' ? (
                <Image source={{ uri: item.uri }} style={styles.previewImage} />
              ) : (
                <View style={[styles.previewImage, styles.videoBadge]}>
                  <Text style={styles.videoBadgeText}>VIDEO</Text>
                </View>
              )}
            </View>
          ))}
        </View>
      ) : null}

      <Pressable
        style={[styles.primaryButton, saving && styles.disabled]}
        disabled={saving}
        onPress={save}
      >
        <Text style={styles.primaryButtonText}>{saving ? 'Saving…' : 'Save spot'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 20,
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  coords: {
    fontSize: 15,
    color: '#555',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#111',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
  },
  previewRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  preview: {
    width: 72,
    height: 72,
    borderRadius: 8,
    overflow: 'hidden',
  },
  previewImage: {
    width: 72,
    height: 72,
    backgroundColor: '#ddd',
  },
  videoBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#222',
  },
  videoBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  primaryButton: {
    backgroundColor: '#111',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 28,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },
});
