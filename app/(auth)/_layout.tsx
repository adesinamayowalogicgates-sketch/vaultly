import { Redirect, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { getAuthToken, getOnboardingCompleted } from '@/lib/session';

export default function AuthLayout() {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<'ok' | 'needs_onboarding' | 'authed'>('needs_onboarding');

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
      } else if (token) {
        setState('authed');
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
  if (state === 'authed') return <Redirect href="/(app)" />;

  return <Stack screenOptions={{ headerShown: false }} />;
}
