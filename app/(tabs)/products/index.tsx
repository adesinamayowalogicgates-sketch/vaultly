import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets, SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import {
  Bolt,
  Boxes,
  Coffee,
  Package,
  Plus,
  Shirt,
  Pencil,
  Minus,
} from 'lucide-react-native';
import { router } from 'expo-router';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import Input from '@/components/ui/Input';
import SectionTitle from '@/components/ui/SectionTitle';
import { colors, radius, spacing, typography } from '@/constants/Theme';
import { addActivity, buildId, getProducts, seedIfEmpty, setProducts } from '@/lib/storage';
import type { Product } from '@/lib/types';

export default function ProductsScreen() {
  const [products, setProductsState] = useState<Product[]>([]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [adjustQty, setAdjustQty] = useState(1);
  const [adjustType, setAdjustType] = useState<'in' | 'out'>('in');
  const [reason, setReason] = useState('');
  const insets = useSafeAreaInsets();

  const loadProducts = useCallback(async () => {
    await seedIfEmpty();
    const next = await getProducts();
    setProductsState(next);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [loadProducts])
  );

  const openSheet = (item: Product) => {
    setSelected(item);
    setAdjustQty(1);
    setAdjustType('in');
    setReason('');
    setSheetVisible(true);
    Haptics.selectionAsync().catch(() => null);
  };

  const closeSheet = () => {
    setSheetVisible(false);
  };

  const handleAdjust = async () => {
    if (!selected || adjustQty <= 0) return;

    const products = await getProducts();
    const updated = products.map((item) => {
      if (item.id !== selected.id) return item;
      const nextStock =
        adjustType === 'in'
          ? item.stock + adjustQty
          : Math.max(0, item.stock - adjustQty);
      return {
        ...item,
        stock: nextStock,
        updatedAt: new Date().toISOString(),
      };
    });

    await setProducts(updated);
    await addActivity({
      id: buildId('act'),
      type: adjustType === 'in' ? 'stock_in' : 'stock_out',
      productId: selected.id,
      productName: selected.name,
      quantity: adjustQty,
      timestamp: new Date().toISOString(),
      note: reason || undefined,
    });

    await loadProducts();
    setSheetVisible(false);
  };

  const listContentPadding = useMemo(
    () => ({ paddingBottom: 140 + insets.bottom }),
    [insets.bottom]
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Products</Text>
            <Text style={styles.subtitle}>{products.length} items tracked</Text>
          </View>
        </View>

        <SectionTitle title="All products" subtitle="Updated just now" />

        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[styles.list, listContentPadding]}
          ListEmptyComponent={
            <EmptyState
              title="No products yet"
              description="Add your first product to start tracking inventory."
              ctaLabel="Add product"
              onPress={() => router.push('/products/new')}
              icon={<Package size={22} color={colors.accent} />}
            />
          }
          renderItem={({ item }) => (
            <Card style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.thumbnail}>
                  {renderCategoryIcon(item.category)}
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text style={styles.cardMeta}>{item.sku}</Text>
                  <View style={styles.badgeRow}>
                    <View style={styles.categoryPill}>
                      <Text style={styles.categoryText}>{item.category}</Text>
                    </View>
                    <View style={styles.stockBadge}>
                      <Text style={styles.stockBadgeText}>{item.stock} {item.unit}</Text>
                    </View>
                  </View>
                </View>
              <Pressable
                style={styles.editButton}
                onPress={() => router.push(`/products/${item.id}`)}
              >
                <Pencil size={16} color={colors.textPrimary} />
              </Pressable>
              </View>
              <View style={styles.cardFooter}>
                <Button
                  title="Adjust"
                  size="sm"
                  onPress={() => openSheet(item)}
                />
              </View>
            </Card>
          )}
        />

        <Pressable
          style={[styles.fab, { bottom: spacing.lg + insets.bottom }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => null);
            router.push('/products/new');
          }}
        >
          <Plus size={18} color="#fff" />
          <Text style={styles.fabText}>Add product</Text>
        </Pressable>

        <AdjustSheet
          visible={sheetVisible}
          product={selected}
          onClose={closeSheet}
          onConfirm={handleAdjust}
          adjustQty={adjustQty}
          setAdjustQty={setAdjustQty}
          adjustType={adjustType}
          setAdjustType={setAdjustType}
          reason={reason}
          setReason={setReason}
        />
      </View>
    </SafeAreaView>
  );
}

type AdjustSheetProps = {
  visible: boolean;
  product: Product | null;
  onClose: () => void;
  onConfirm: () => void;
  adjustQty: number;
  setAdjustQty: (value: number) => void;
  adjustType: 'in' | 'out';
  setAdjustType: (value: 'in' | 'out') => void;
  reason: string;
  setReason: (value: string) => void;
};

function AdjustSheet({
  visible,
  product,
  onClose,
  onConfirm,
  adjustQty,
  setAdjustQty,
  adjustType,
  setAdjustType,
  reason,
  setReason,
}: AdjustSheetProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(visible ? 1 : 0, { duration: 250 });
  }, [visible, progress]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: progress.value * 0.6,
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.value) * 320 }],
  }));

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <View style={styles.sheetRoot}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose}>
          <Animated.View style={[styles.overlay, overlayStyle]} />
        </Pressable>
        <Animated.View style={[styles.sheet, sheetStyle]}>
          <View style={styles.sheetHandle} />
          <Text style={styles.sheetTitle}>Adjust stock</Text>
          <Text style={styles.sheetSubtitle}>{product?.name}</Text>

          <View style={styles.toggleRow}>
            <Pressable
              style={[styles.toggleButton, adjustType === 'in' ? styles.toggleActive : null]}
              onPress={() => setAdjustType('in')}
            >
              <Text style={[styles.toggleText, adjustType === 'in' ? styles.toggleTextActive : null]}>Stock in</Text>
            </Pressable>
            <Pressable
              style={[styles.toggleButton, adjustType === 'out' ? styles.toggleActive : null]}
              onPress={() => setAdjustType('out')}
            >
              <Text style={[styles.toggleText, adjustType === 'out' ? styles.toggleTextActive : null]}>Stock out</Text>
            </Pressable>
          </View>

          <View style={styles.stepper}>
            <Pressable
              style={styles.stepperButton}
              onPress={() => setAdjustQty(Math.max(1, adjustQty - 1))}
            >
              <Minus size={16} color={colors.textPrimary} />
            </Pressable>
            <Text style={styles.stepperValue}>{adjustQty}</Text>
            <Pressable
              style={styles.stepperButton}
              onPress={() => setAdjustQty(adjustQty + 1)}
            >
              <Plus size={16} color={colors.textPrimary} />
            </Pressable>
          </View>

          <Input
            label="Reason (optional)"
            value={reason}
            onChangeText={setReason}
            placeholder="Restock from supplier"
          />

          <View style={styles.sheetActions}>
            <Button title="Cancel" variant="ghost" onPress={onClose} />
            <Button title="Update stock" onPress={onConfirm} />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

function renderCategoryIcon(category: string) {
  const key = category.toLowerCase();
  const iconProps = { size: 18, color: colors.accent };

  if (key.includes('apparel') || key.includes('clothing')) {
    return <Shirt {...iconProps} />;
  }
  if (key.includes('coffee') || key.includes('beverage')) {
    return <Coffee {...iconProps} />;
  }
  if (key.includes('electronics') || key.includes('device')) {
    return <Bolt {...iconProps} />;
  }
  if (key.includes('storage') || key.includes('warehouse')) {
    return <Boxes {...iconProps} />;
  }

  return <Package {...iconProps} />;
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontFamily: typography.fonts.headingBold,
    fontSize: typography.sizes.display,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontFamily: typography.fonts.body,
  },
  list: {
    gap: spacing.md,
  },
  card: {
    gap: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'flex-start',
  },
  thumbnail: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
    gap: spacing.xs,
  },
  cardTitle: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.md,
    color: colors.textPrimary,
  },
  cardMeta: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  categoryPill: {
    backgroundColor: colors.chip,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  categoryText: {
    fontFamily: typography.fonts.bodyMedium,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  stockBadge: {
    backgroundColor: '#E7F2EF',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  stockBadgeText: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.xs,
    color: colors.accent,
  },
  editButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardFooter: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingVertical: 12,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  fabText: {
    fontFamily: typography.fonts.bodySemi,
    color: '#fff',
    fontSize: typography.sizes.sm,
  },
  sheetRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  sheet: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.lg,
    gap: spacing.md,
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
  },
  sheetTitle: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.lg,
    color: colors.textPrimary,
  },
  sheetSubtitle: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  toggleButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  toggleActive: {
    backgroundColor: colors.accentSoft,
    borderColor: '#CFE6E0',
  },
  toggleText: {
    fontFamily: typography.fonts.bodyMedium,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  toggleTextActive: {
    color: colors.accent,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  stepperButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperValue: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.lg,
    color: colors.textPrimary,
  },
  sheetActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
