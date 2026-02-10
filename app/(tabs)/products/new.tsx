import { ScrollView, StyleSheet, Text } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductForm, { type ProductFormValues } from '@/components/ProductForm';
import { colors, spacing, typography } from '@/constants/Theme';
import { addActivity, buildId, getProducts, setProducts } from '@/lib/storage';
import type { Product } from '@/lib/types';

export default function NewProductScreen() {
  const handleSubmit = async (values: ProductFormValues) => {
    const products = await getProducts();
    const nextProduct: Product = {
      id: buildId('prod'),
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

    const nextProducts = [nextProduct, ...products];
    await setProducts(nextProducts);
    await addActivity({
      id: buildId('act'),
      type: 'create',
      productId: nextProduct.id,
      productName: nextProduct.name,
      quantity: nextProduct.stock,
      timestamp: new Date().toISOString(),
    });

    router.back();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Add product</Text>
        <Text style={styles.subtitle}>Create a new item to track.</Text>
        <ProductForm submitLabel="Save product" onSubmit={handleSubmit} />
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
