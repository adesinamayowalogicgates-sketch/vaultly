import { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Boxes } from 'lucide-react-native';
import { router } from 'expo-router';
import Button from '@/components/ui/Button';
import OnboardingSlide from '@/components/OnboardingSlide';
import { colors, spacing, typography } from '@/constants/Theme';

const slides = [
  {
    title: 'Welcome to Vaultly',
    subtitle: 'Track your inventory in minutes with a clean, reliable workspace.',
    accent: '#E7F2EF',
    image: { uri: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&q=80&auto=format&fit=crop' },
  },
  {
    title: 'Stay ahead of low stock',
    subtitle: 'Instant visibility into what is running low across shelves and storage.',
    accent: '#FDF3E4',
    image: { uri: 'https://images.unsplash.com/photo-1515169067865-5387ec356754?w=1200&q=80&auto=format&fit=crop' },
  },
  {
    title: 'Every movement logged',
    subtitle: 'Stock in, stock out, and edits are captured automatically.',
    accent: '#ECF1FA',
    image: { uri: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&q=80&auto=format&fit=crop' },
  },
];

export default function OnboardingScreen() {
  const scrollRef = useRef<ScrollView | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const heroHeight = Math.round((height - insets.top - insets.bottom) * 0.55);

  const handleScroll = (event: any) => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveIndex(nextIndex);
  };

  const handleNext = () => {
    if (activeIndex < slides.length - 1) {
      scrollRef.current?.scrollTo({ x: width * (activeIndex + 1), animated: true });
    } else {
      router.replace('/login');
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.topBar, { paddingTop: insets.top + spacing.sm }]}
      >
        <View style={styles.brandRow}>
          <View style={styles.brandBadge}>
            <Boxes size={18} color={colors.accent} />
          </View>
          <Text style={styles.brand}>Vaultly</Text>
        </View>
        <Pressable onPress={() => router.replace('/login')}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.carousel}
      >
        {slides.map((slide, index) => (
          <View key={slide.title} style={[styles.slide, { width }]}
          >
            <OnboardingSlide
              imageSource={slide.image}
              title={slide.title}
              subtitle={slide.subtitle}
              accentTint={slide.accent}
              heroHeight={heroHeight}
              isActive={activeIndex === index}
            />
          </View>
        ))}
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
        <View style={styles.dots}>
          {slides.map((_, index) => (
            <PaginationDot key={`dot-${index}`} active={index === activeIndex} />
          ))}
        </View>
        {activeIndex === slides.length - 1 ? (
          <View style={styles.ctaStack}>
            <Button title="Get started" onPress={() => router.replace('/signup')} size="lg" />
            <Button
              title="I already have an account"
              onPress={() => router.replace('/login')}
              variant="ghost"
              size="md"
            />
          </View>
        ) : (
          <Button title="Next" onPress={handleNext} size="lg" />
        )}
      </View>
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
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    marginTop: spacing.lg,
  },
  slide: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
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
