import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';
import { router } from 'expo-router';
import { getAuthToken, getOnboardingCompleted } from '@/lib/session';

export default function Index() {
  useEffect(() => {
    let isActive = true;

    const run = async () => {
      const [onboarded, token] = await Promise.all([
        getOnboardingCompleted(),
        getAuthToken(),
      ]);

      if (!isActive) return;

      if (!onboarded) {
        router.replace('/onboarding');
        return;
      }

      if (!token) {
        router.replace('/(auth)/login');
        return;
      }

      router.replace('/(app)');
    };

    run();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <View style={styles.container}>
      <LottieView
        source={require('../assets/animations/splash.json')}
        autoPlay
        loop={false}
        style={styles.animation}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#05070A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  animation: {
    width: 220,
    height: 220,
  },
});
