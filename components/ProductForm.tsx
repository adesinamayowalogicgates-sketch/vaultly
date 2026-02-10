import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { spacing } from '@/constants/Theme';
import type { Product } from '@/lib/types';

export type ProductFormValues = {
  name: string;
  sku: string;
  category: string;
  location: string;
  unit: string;
  cost: string;
  price: string;
  stock: string;
  lowStockThreshold: string;
};

type ProductFormProps = {
  initialValues?: Partial<Product>;
  onSubmit: (values: ProductFormValues) => void | Promise<void>;
  submitLabel: string;
};

export default function ProductForm({
  initialValues,
  onSubmit,
  submitLabel,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>({
    name: initialValues?.name ?? '',
    sku: initialValues?.sku ?? '',
    category: initialValues?.category ?? '',
    location: initialValues?.location ?? '',
    unit: initialValues?.unit ?? 'pcs',
    cost: initialValues?.cost?.toString() ?? '',
    price: initialValues?.price?.toString() ?? '',
    stock: initialValues?.stock?.toString() ?? '',
    lowStockThreshold: initialValues?.lowStockThreshold?.toString() ?? '',
  });

  const updateField = (key: keyof ProductFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <View style={styles.form}>
      <Input
        label="Product name"
        value={values.name}
        onChangeText={(value) => updateField('name', value)}
        placeholder="Product name"
      />
      <Input
        label="SKU"
        value={values.sku}
        onChangeText={(value) => updateField('sku', value)}
        placeholder="SKU"
      />
      <Input
        label="Category"
        value={values.category}
        onChangeText={(value) => updateField('category', value)}
        placeholder="Category"
      />
      <Input
        label="Location"
        value={values.location}
        onChangeText={(value) => updateField('location', value)}
        placeholder="Storage location"
      />
      <View style={styles.row}>
        <View style={styles.rowItem}>
          <Input
            label="Unit"
            value={values.unit}
            onChangeText={(value) => updateField('unit', value)}
            placeholder="pcs"
          />
        </View>
        <View style={styles.rowItem}>
          <Input
            label="Stock"
            value={values.stock}
            onChangeText={(value) => updateField('stock', value)}
            placeholder="0"
            keyboardType="numeric"
          />
        </View>
      </View>
      <View style={styles.row}>
        <View style={styles.rowItem}>
          <Input
            label="Cost"
            value={values.cost}
            onChangeText={(value) => updateField('cost', value)}
            placeholder="0.00"
            keyboardType="numeric"
          />
        </View>
        <View style={styles.rowItem}>
          <Input
            label="Price"
            value={values.price}
            onChangeText={(value) => updateField('price', value)}
            placeholder="0.00"
            keyboardType="numeric"
          />
        </View>
      </View>
      <Input
        label="Low stock threshold"
        value={values.lowStockThreshold}
        onChangeText={(value) => updateField('lowStockThreshold', value)}
        placeholder="0"
        keyboardType="numeric"
      />

      <Button title={submitLabel} onPress={() => onSubmit(values)} size="lg" />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  rowItem: {
    flex: 1,
  },
});
