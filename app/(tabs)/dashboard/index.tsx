import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import SectionTitle from '@/components/ui/SectionTitle';
import { colors, radius, spacing, typography } from '@/constants/Theme';
import { seedIfEmpty, getProducts, getActivity } from '@/lib/storage';
import type { ActivityEntry, Product } from '@/lib/types';

export default function DashboardScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);

  const loadData = useCallback(async () => {
    await seedIfEmpty();
    const [nextProducts, nextActivity] = await Promise.all([
      getProducts(),
      getActivity(),
    ]);
    setProducts(nextProducts);
    setActivity(nextActivity);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [loadData])
  );

  const lowStock = products.filter(
    (item) => item.stock <= item.lowStockThreshold
  );
  const totalStock = products.reduce((sum, item) => sum + item.stock, 0);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Today at a glance</Text>
      </View>

      <View style={styles.summaryRow}>
        <Card style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Feather name="layers" size={18} color={colors.accent} />
          </View>
          <Text style={styles.summaryLabel}>Total items</Text>
          <Text style={styles.summaryValue}>{products.length}</Text>
        </Card>
        <Card style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Feather name="archive" size={18} color={colors.accent} />
          </View>
          <Text style={styles.summaryLabel}>Units in stock</Text>
          <Text style={styles.summaryValue}>{totalStock}</Text>
        </Card>
      </View>

      <Card style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Stock spread</Text>
          <Text style={styles.chartMeta}>Last 7 days</Text>
        </View>
        <View style={styles.chartBars}>
          {buildChartBars(products).map((value, index) => (
            <View key={`bar-${index}`} style={styles.chartBarItem}>
              <View style={[styles.chartBar, { height: 12 + value * 48 }]} />
            </View>
          ))}
        </View>
      </Card>

      <Card style={styles.alertCard}>
        <View style={styles.alertContent}>
          <View style={styles.alertIcon}>
            <Feather name="alert-triangle" size={18} color="#8B5E1D" />
          </View>
          <View style={styles.alertTextBlock}>
            <Text style={styles.alertTitle}>Low stock alert</Text>
            <Text style={styles.alertText}>
              {lowStock.length === 0
                ? 'Everything looks healthy.'
                : `${lowStock.length} items need attention.`}
            </Text>
          </View>
        </View>
        <Button title="Review" size="sm" onPress={() => router.push('/products')} />
      </Card>

      <SectionTitle title="Recent activity" />
      <FlatList
        data={activity.slice(0, 5)}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.activityItem}>
            <View style={styles.activityBadge}>
              <Feather name="clock" size={16} color={colors.accent} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{item.productName}</Text>
              <Text style={styles.activityMeta}>{formatActivity(item)}</Text>
            </View>
            <Text style={styles.activityQty}>
              {item.type === 'stock_out' ? '-' : '+'}{item.quantity}
            </Text>
          </Card>
        )}
      />
    </View>
  );
}

function formatActivity(entry: ActivityEntry) {
  switch (entry.type) {
    case 'create':
      return 'Created product';
    case 'edit':
      return 'Updated details';
    case 'stock_in':
      return 'Stock in';
    case 'stock_out':
      return 'Stock out';
    default:
      return 'Activity';
  }
}

function buildChartBars(products: Product[]) {
  const base = products.length === 0 ? [0.2, 0.4, 0.3, 0.5, 0.35, 0.6, 0.25] : [
    0.3, 0.55, 0.4, 0.7, 0.5, 0.8, 0.45,
  ];
  return base;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  header: {
    marginBottom: spacing.lg,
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
  summaryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  summaryCard: {
    flex: 1,
    gap: spacing.xs,
  },
  summaryIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.md,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryLabel: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes.lg,
    color: colors.textPrimary,
  },
  chartCard: {
    marginTop: spacing.lg,
    padding: spacing.md,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  chartTitle: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.sm,
    color: colors.textPrimary,
  },
  chartMeta: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    height: 80,
  },
  chartBarItem: {
    flex: 1,
    alignItems: 'center',
  },
  chartBar: {
    width: '100%',
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
  alertCard: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderColor: '#F1E1C8',
    backgroundColor: '#FDF7EE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  alertIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#F4E4C8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  alertTextBlock: {
    flex: 1,
  },
  alertTitle: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.sm,
    color: '#8B5E1D',
  },
  alertText: {
    marginTop: spacing.xxs,
    color: '#9C7A4A',
    fontSize: typography.sizes.xs,
    fontFamily: typography.fonts.body,
  },
  list: {
    paddingBottom: spacing.xl,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  activityBadge: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.sm,
    color: colors.textPrimary,
  },
  activityMeta: {
    marginTop: 2,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    fontFamily: typography.fonts.body,
  },
  activityQty: {
    fontFamily: typography.fonts.bodySemi,
    fontSize: typography.sizes.sm,
    color: colors.textPrimary,
  },
});
