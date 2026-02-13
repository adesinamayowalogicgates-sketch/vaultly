import { spacing, typography } from '@/constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect } from 'react';
import { ImageBackground, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';
import Animated, {
  Extrapolation,
  SharedValue,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export type OnboardingSlideProps = {
  imageSource: ImageSourcePropType;
  title: string;
  subtitle: string;
  accentTint: string;
  heroHeight: number;
  isActive: boolean;
  index: number;
  width: number;
  scrollX: SharedValue<number>;
};

export default function OnboardingSlide({
  imageSource,
  title,
  subtitle,
  accentTint,
  heroHeight,
  isActive,
  index,
  width,
  scrollX,
}: OnboardingSlideProps) {
  const progress = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(isActive ? 1 : 0, { duration: 350 });
  }, [isActive, progress]);

  const textStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 10 }],
  }));

  const imageStyle = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
    const translateX = interpolate(scrollX.value, inputRange, [-18, 0, 18], Extrapolation.CLAMP);
    return { transform: [{ translateX }] };
  });

  const AnimatedImageBackground = Animated.createAnimatedComponent(ImageBackground);

  return (
    <View style={[styles.container, { height: heroHeight }]}> 
      <AnimatedImageBackground
        source={imageSource}
        resizeMode="cover"
        style={[styles.heroFrame, { backgroundColor: accentTint }, imageStyle]}
      >
        <LinearGradient
          colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.30)', 'rgba(0,0,0,0.72)']}
          style={styles.scrim}
        />
        <Animated.View style={[styles.textWrap, textStyle]}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </Animated.View>
      </AnimatedImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    overflow: 'hidden',
    borderRadius: 24,
  },
  heroFrame: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '55%',
  },
  textWrap: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.xxxl,
    gap: spacing.sm,
  },
  title: {
    fontFamily: typography.fonts.heading,
    fontSize: 35,
    color: '#FFFFFF',
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.28)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontFamily: typography.fonts.body,
    fontSize: 16,
    color: 'rgba(255,255,255,0.88)',
    lineHeight: typography.lineHeights.sm,
    textShadowColor: 'rgba(0,0,0,0.22)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
});
