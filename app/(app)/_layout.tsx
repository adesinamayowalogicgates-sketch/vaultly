import { Redirect, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { getAuthToken, getOnboardingCompleted } from '@/lib/session';

export default function AppLayout() {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<'ok' | 'needs_onboarding' | 'needs_auth'>('needs_onboarding');

  useEffect(() => {
    let isActive = true;
    const run = async () => {
      const [onboarded, token] = await Promise.all([
        getOnboardingCompleted(),
        getAuthToken(),
      ]);

      if (!isActive) return;

      if (!onboarded) {
        setState('needs_onboarding');
      } else if (!token) {
        setState('needs_auth');
      } else {
        setState('ok');
      }

      setReady(true);
    };

    run();
    return () => {
      isActive = false;
    };
  }, []);

  if (!ready) return null;
  if (state === 'needs_onboarding') return <Redirect href="/onboarding" />;
  if (state === 'needs_auth') return <Redirect href="/(auth)/login" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
