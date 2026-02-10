import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import { colors, spacing, typography } from '@/constants/Theme';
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
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.container}>
          <Text style={styles.title}>Product not found</Text>
          <Text style={styles.subtitle}>Return to the list to try again.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.title}>{isStockIn ? 'Stock in' : 'Stock out'}</Text>
        <Text style={styles.subtitle}>{product.name}</Text>

        <Card style={styles.card}>
          <Text style={styles.cardLabel}>Current stock</Text>
          <Text style={styles.cardValue}>
            {product.stock} {product.unit}
          </Text>
          <Text style={styles.cardHint}>Location: {product.location || 'Unassigned'}</Text>
        </Card>

        <Input
          label="Quantity"
          value={quantity}
          onChangeText={setQuantity}
          placeholder="0"
          keyboardType="numeric"
        />

        <Button title="Update stock" onPress={handleSave} size="lg" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    flex: 1,
    gap: spacing.lg,
  },
  title: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.xl,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
    fontFamily: typography.fonts.body,
  },
  card: {
    marginTop: spacing.sm,
  },
  cardLabel: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    fontFamily: typography.fonts.body,
  },
  cardValue: {
    marginTop: spacing.sm,
    fontSize: typography.sizes.lg,
    fontFamily: typography.fonts.heading,
    color: colors.textPrimary,
  },
  cardHint: {
    marginTop: spacing.xs,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    fontFamily: typography.fonts.body,
  },
});
