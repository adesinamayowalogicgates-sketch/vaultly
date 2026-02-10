import { useEffect } from 'react';
import { ImageBackground, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, typography } from '@/constants/Theme';

export type OnboardingSlideProps = {
  imageSource: ImageSourcePropType;
  title: string;
  subtitle: string;
  accentTint: string;
  heroHeight: number;
  isActive: boolean;
};

export default function OnboardingSlide({
  imageSource,
  title,
  subtitle,
  accentTint,
  heroHeight,
  isActive,
}: OnboardingSlideProps) {
  const progress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(isActive ? 1 : 0, { duration: 450 });
  }, [isActive, progress]);

  const heroStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 14 }],
  }));

  const cardStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 18 }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.heroWrap, heroStyle, { height: heroHeight }]}>
        <View style={[styles.heroFrame, { backgroundColor: accentTint }]}
        >
          <ImageBackground
            source={imageSource}
            resizeMode="cover"
            style={styles.heroImage}
            imageStyle={styles.heroImageClip}
          >
            <LinearGradient
              colors={['rgba(0,0,0,0.0)', 'rgba(0,0,0,0.25)']}
              style={StyleSheet.absoluteFill}
            />
          </ImageBackground>
        </View>
      </Animated.View>

      <Animated.View style={[styles.textCard, cardStyle]}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flex: 1,
  },
  heroWrap: {
    justifyContent: 'center',
  },
  heroFrame: {
    borderRadius: 24,
    padding: spacing.md,
    shadowColor: '#0D0D0D',
    shadowOpacity: 0.14,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroImageClip: {
    borderRadius: 24,
  },
  textCard: {
    backgroundColor: colors.card,
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#0D0D0D',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  title: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.lg,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: spacing.sm,
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    lineHeight: typography.lineHeights.sm,
  },
});
