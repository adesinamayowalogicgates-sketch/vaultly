import OnboardingSlide from '@/components/OnboardingSlide';
import Button from '@/components/ui/Button';
import { colors, spacing, typography } from '@/constants/Theme';
import { onboardingSlides } from '@/constants/onboarding';
import { router } from 'expo-router';
import { Boxes } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { setOnboardingCompleted } from '@/lib/session';

const slideAccents = ['#E7F2EF', '#FDF3E4', '#ECF1FA'];

export default function OnboardingScreen() {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const [activeIndex, setActiveIndex] = useState(0);
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const scrollX = useSharedValue(0);
  const footerProgress = useSharedValue(1);

  const heroHeight = Math.round((height - insets.top - insets.bottom) * 0.8);

  const onMomentumScrollEnd = (event: any) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(nextIndex);
  };

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  useEffect(() => {
    footerProgress.value = 0.92;
    footerProgress.value = withTiming(1, { duration: 220 });
  }, [activeIndex, footerProgress]);

  const footerStyle = useAnimatedStyle(() => ({
    opacity: footerProgress.value,
    transform: [{ translateY: (1 - footerProgress.value) * 6 }],
  }));

  const handleNext = () => {
    if (activeIndex < onboardingSlides.length - 1) {
      const nextIndex = activeIndex + 1;
      setActiveIndex(nextIndex);
      scrollTo(scrollRef, width * nextIndex, 0, true);
    } else {
      router.replace('/(auth)/login');
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}>
        <View style={styles.brandRow}>
          <View style={styles.brandBadge}>
            <Boxes size={18} color={colors.accent} />
          </View>
          <Text style={styles.brand}>Vaultly</Text>
        </View>
        <Pressable
          onPress={async () => {
            await setOnboardingCompleted(true);
            router.replace('/(auth)/login');
          }}
        >
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        style={styles.carousel}
        onScroll={scrollHandler}
        onMomentumScrollEnd={onMomentumScrollEnd}
      >
        {onboardingSlides.map((slide, index) => (
          <View key={slide.title} style={{ width, height }}>
            <OnboardingSlide
              imageSource={slide.image}
              title={slide.title}
              subtitle={slide.subtitle}
              accentTint={slideAccents[index % slideAccents.length]}
              heroHeight={heroHeight}
              isActive={activeIndex === index}
              index={index}
              width={width}
              scrollX={scrollX}
            />
          </View>
        ))}
      </Animated.ScrollView>

      <Animated.View style={[styles.footer, { paddingBottom: insets.bottom + spacing.xl }, footerStyle]}>
        <View style={styles.dots}>
          {onboardingSlides.map((_, index) => (
            <PaginationDot key={`dot-${index}`} active={index === activeIndex} />
          ))}
        </View>
        {activeIndex === onboardingSlides.length - 1 ? (
          <View style={styles.ctaStack}>
            <Button
              title="Get started"
              onPress={async () => {
                await setOnboardingCompleted(true);
                router.replace('/(auth)/register');
              }}
              size="lg"
            />
            <Button
              title="I already have an account"
              onPress={async () => {
                await setOnboardingCompleted(true);
                router.replace('/(auth)/login');
              }}
              variant="ghost"
              size="md"
            />
          </View>
        ) : (
          <Button title="Next" onPress={handleNext} size="lg" />
        )}
      </Animated.View>
    </View>
  );
}

type PaginationDotProps = {
  active: boolean;
};

function PaginationDot({ active }: PaginationDotProps) {
  const progress = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, { duration: 250 });
  }, [active, progress]);

  const dotStyle = useAnimatedStyle(() => ({
    width: 8 + progress.value * 16,
    backgroundColor: active ? colors.accent : '#D2CCC6',
  }));

  return <Animated.View style={[styles.dot, dotStyle]} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  brandBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontFamily: typography.fonts.headingBold,
    fontSize: typography.sizes.xl,
    color: colors.textPrimary,
  },
  skip: {
    fontFamily: typography.fonts.bodyMedium,
    color: colors.textSecondary,
  },
  carousel: {
    flex: 1,
    marginTop: 0,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    backgroundColor: 'transparent',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  ctaStack: {
    gap: spacing.sm,
  },
});
