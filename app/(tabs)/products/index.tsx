import { useCallback, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import EmptyState from '@/components/ui/EmptyState';
import SectionTitle from '@/components/ui/SectionTitle';
import { colors, radius, spacing, typography } from '@/constants/Theme';
import { getProducts, seedIfEmpty } from '@/lib/storage';
import type { Product } from '@/lib/types';

export default function ProductsScreen() {
  const [products, setProducts] = useState<Product[]>([]);

  const loadProducts = useCallback(async () => {
    await seedIfEmpty();
    const next = await getProducts();
    setProducts(next);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [loadProducts])
  );

  return (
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
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            icon="package"
            title="No products yet"
            description="Add your first product to start tracking inventory."
            ctaLabel="Add product"
            onPress={() => router.push('/products/new')}
          />
        }
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.thumbnail}>
                <Feather name="box" size={18} color={colors.accent} />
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
                <Feather name="edit-2" size={16} color={colors.textPrimary} />
              </Pressable>
            </View>
            <View style={styles.cardFooter}>
              <Button
                title="Stock in"
                size="sm"
                variant="secondary"
                onPress={() => router.push(`/products/${item.id}/stock?type=in`)}
              />
              <Button
                title="Stock out"
                size="sm"
                variant="ghost"
                onPress={() => router.push(`/products/${item.id}/stock?type=out`)}
              />
            </View>
          </Card>
        )}
      />

      <Pressable
        style={styles.fab}
        onPress={() => router.push('/products/new')}
      >
        <Feather name="plus" size={20} color="#fff" />
        <Text style={styles.fabText}>Add product</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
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
    paddingBottom: 120,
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
    bottom: spacing.lg,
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
});
