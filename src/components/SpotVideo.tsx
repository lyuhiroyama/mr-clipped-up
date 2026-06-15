import { StyleSheet } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

type Props = {
  uri: string;
};

export default function SpotVideo({ uri }: Props) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = false;
  });

  return <VideoView player={player} style={styles.video} contentFit="cover" nativeControls />;
}

const styles = StyleSheet.create({
  video: {
    width: '100%',
    height: 220,
    borderRadius: 10,
    backgroundColor: '#000',
  },
});
