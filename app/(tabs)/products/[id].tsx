import { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductForm, { type ProductFormValues } from '@/components/ProductForm';
import { colors, spacing, typography } from '@/constants/Theme';
import { addActivity, buildId, getProducts, setProducts } from '@/lib/storage';
import type { Product } from '@/lib/types';

export default function EditProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const loadProduct = useCallback(async () => {
    const products = await getProducts();
    const found = products.find((item) => item.id === id);
    setProduct(found ?? null);
  }, [id]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const handleSubmit = async (values: ProductFormValues) => {
    const products = await getProducts();
    const updated = products.map((item) => {
      if (item.id !== id) return item;
      return {
        ...item,
        name: values.name,
        sku: values.sku,
        category: values.category,
        location: values.location,
        unit: values.unit || 'pcs',
        cost: Number(values.cost || 0),
        price: Number(values.price || 0),
        stock: Number(values.stock || 0),
        lowStockThreshold: Number(values.lowStockThreshold || 0),
        updatedAt: new Date().toISOString(),
      };
    });

    const current = updated.find((item) => item.id === id);
    if (current) {
      await setProducts(updated);
      await addActivity({
        id: buildId('act'),
        type: 'edit',
        productId: current.id,
        productName: current.name,
        quantity: current.stock,
        timestamp: new Date().toISOString(),
      });
    }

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
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Edit product</Text>
        <Text style={styles.subtitle}>{product.name}</Text>
        <ProductForm
          submitLabel="Save changes"
          initialValues={product}
          onSubmit={handleSubmit}
        />
      </ScrollView>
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
    paddingBottom: spacing.xl,
    flexGrow: 1,
  },
  title: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.xl,
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    color: colors.textSecondary,
    fontFamily: typography.fonts.body,
  },
});
