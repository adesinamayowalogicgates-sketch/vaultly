import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { colors, radius, spacing } from '@/constants/Theme';
import { addActivity, buildId, getProducts, setProducts } from '@/lib/storage';
import type { Product } from '@/lib/types';

export default function StockAdjustScreen() {
  const { id, type } = useLocalSearchParams<{ id: string; type?: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState('');

  const isStockIn = type !== 'out';

  const loadProduct = useCallback(async () => {
    const products = await getProducts();
    const found = products.find((item) => item.id === id);
    setProduct(found ?? null);
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const handleSave = async () => {
    if (!product) return;
    const delta = Math.max(0, Number(quantity || 0));
    if (!delta) return;

    const products = await getProducts();
    const updated = products.map((item) => {
      if (item.id !== product.id) return item;
      const nextStock = isStockIn ? item.stock + delta : Math.max(0, item.stock - delta);
      return {
        ...item,
        stock: nextStock,
        updatedAt: new Date().toISOString(),
      };
    });

    await setProducts(updated);
    await addActivity({
      id: buildId('act'),
      type: isStockIn ? 'stock_in' : 'stock_out',
      productId: product.id,
      productName: product.name,
      quantity: delta,
      timestamp: new Date().toISOString(),
    });

    router.back();
  };

  if (!product) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Product not found</Text>
        <Text style={styles.subtitle}>Return to the list to try again.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isStockIn ? 'Stock in' : 'Stock out'}</Text>
      <Text style={styles.subtitle}>{product.name}</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Current stock</Text>
        <Text style={styles.cardValue}>
          {product.stock} {product.unit}
        </Text>
        <Text style={styles.cardHint}>Location: {product.location || 'Unassigned'}</Text>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Quantity</Text>
        <TextInput
          value={quantity}
          onChangeText={setQuantity}
          placeholder="0"
          placeholderTextColor="#A8A3A0"
          keyboardType="numeric"
          style={styles.input}
        />
      </View>

      <Pressable style={styles.primaryButton} onPress={handleSave}>
        <Text style={styles.primaryButtonText}>Update stock</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    color: colors.textSecondary,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  cardLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  cardValue: {
    marginTop: spacing.sm,
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardHint: {
    marginTop: spacing.xs,
    fontSize: 12,
    color: colors.textSecondary,
  },
  field: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.textPrimary,
    backgroundColor: '#FAF9F7',
  },
  primaryButton: {
    backgroundColor: colors.accent,
    borderRadius: radius.lg,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
});
