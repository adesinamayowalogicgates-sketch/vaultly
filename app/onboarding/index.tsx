import { useRef, useState } from 'react';
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { colors, radius, spacing, typography } from '@/constants/Theme';

const { width } = Dimensions.get('window');

const slides = [
  {
    title: 'Welcome to Vaultly',
    description: 'Track your inventory in minutes with a clean, reliable workspace.',
    icon: 'package',
    accent: '#E7F2EF',
    glow: '#CDE6E0',
  },
  {
    title: 'Stay ahead of low stock',
    description: 'Instant visibility into what is running low across shelves and storage.',
    icon: 'alert-circle',
    accent: '#FDF3E4',
    glow: '#F5D8B0',
  },
  {
    title: 'Every movement logged',
    description: 'Stock in, stock out, and edits are captured automatically.',
    icon: 'activity',
    accent: '#ECF1FA',
    glow: '#C9D8F5',
  },
];

export default function OnboardingScreen() {
  const scrollRef = useRef<ScrollView | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
      <View style={styles.topBar}>
        <Text style={styles.brand}>Vaultly</Text>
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
          <View key={slide.title} style={[styles.slide, { width }]}>
            <View style={styles.heroWrap}>
              <View style={[styles.heroGlow, { backgroundColor: slide.glow }]} />
              <View style={[styles.heroCard, { backgroundColor: slide.accent }]}
              >
                <View style={styles.heroIconWrap}>
                  <Feather name={slide.icon as any} size={28} color={colors.textPrimary} />
                </View>
                <View style={styles.heroRow}>
                  <View style={styles.heroBar} />
                  <View style={styles.heroBarSmall} />
                </View>
                <View style={styles.heroRow}>
                  <View style={styles.heroBarSmall} />
                  <View style={styles.heroBar} />
                </View>
              </View>
            </View>

            <Card style={styles.bottomCard} elevated>
              <Text style={styles.slideTitle}>{slide.title}</Text>
              <Text style={styles.slideDescription}>{slide.description}</Text>
            </Card>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {slides.map((_, index) => (
            <View
              key={`dot-${index}`}
              style={[styles.dot, index === activeIndex ? styles.dotActive : null]}
            />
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    justifyContent: 'space-between',
    paddingBottom: spacing.lg,
  },
  heroWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  heroGlow: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 130,
    opacity: 0.6,
  },
  heroCard: {
    width: 220,
    height: 220,
    borderRadius: 36,
    padding: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  heroRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  heroBar: {
    width: 70,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.card,
  },
  heroBarSmall: {
    width: 40,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.card,
  },
  bottomCard: {
    borderRadius: radius.xl,
    padding: spacing.lg,
  },
  slideTitle: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.lg,
    color: colors.textPrimary,
  },
  slideDescription: {
    marginTop: spacing.sm,
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    lineHeight: typography.lineHeights.sm,
  },
  footer: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D2CCC6',
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.accent,
  },
  ctaStack: {
    gap: spacing.sm,
  },
});
