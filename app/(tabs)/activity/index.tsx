import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors, radius, spacing } from '@/constants/Theme';
import { getActivity, seedIfEmpty } from '@/lib/storage';
import type { ActivityEntry } from '@/lib/types';

export default function ActivityScreen() {
  const [activity, setActivity] = useState<ActivityEntry[]>([]);

  const loadActivity = useCallback(async () => {
    await seedIfEmpty();
    const next = await getActivity();
    setActivity(next);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadActivity();
    }, [loadActivity])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Activity</Text>
      <Text style={styles.subtitle}>Every inventory movement is captured.</Text>

      <FlatList
        data={activity}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>{item.productName}</Text>
              <Text style={styles.cardQty}>
                {item.type === 'stock_out' ? '-' : '+'}{item.quantity}
              </Text>
            </View>
            <Text style={styles.cardMeta}>{formatActivity(item)}</Text>
            {item.note ? <Text style={styles.cardNote}>{item.note}</Text> : null}
          </View>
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
      return 'Updated product details';
    case 'stock_in':
      return 'Stock in';
    case 'stock_out':
      return 'Stock out';
    default:
      return 'Activity';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: spacing.xs,
    color: colors.textSecondary,
  },
  list: {
    paddingVertical: spacing.lg,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  cardQty: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  cardMeta: {
    marginTop: spacing.xs,
    fontSize: 12,
    color: colors.textSecondary,
  },
  cardNote: {
    marginTop: spacing.xs,
    fontSize: 12,
    color: colors.textSecondary,
  },
});
