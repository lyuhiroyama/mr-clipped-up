import AsyncStorage from '@react-native-async-storage/async-storage';

import type { NewSpot, Spot } from '@/types';

const STORAGE_KEY = 'spots:v1';

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export async function getSpots(): Promise<Spot[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Spot[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Corrupt payload: start clean rather than crashing the app.
    return [];
  }
}

export async function addSpot(input: NewSpot): Promise<Spot> {
  const spots = await getSpots();
  const spot: Spot = {
    ...input,
    id: makeId(),
    createdAt: Date.now(),
  };
  const next = [spot, ...spots];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return spot;
}

export async function getSpot(id: string): Promise<Spot | undefined> {
  const spots = await getSpots();
  return spots.find((s) => s.id === id);
}

export async function deleteSpot(id: string): Promise<void> {
  const spots = await getSpots();
  const next = spots.filter((s) => s.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}
