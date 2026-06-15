import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Map: undefined;
  AddSpot: { latitude: number; longitude: number };
  AllSpots: undefined;
  SpotDetail: { id: string };
};

export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

declare global {
  namespace ReactNavigation {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface RootParamList extends RootStackParamList {}
  }
}
