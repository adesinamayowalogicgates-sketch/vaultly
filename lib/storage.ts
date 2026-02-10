import AsyncStorage from '@react-native-async-storage/async-storage';
import { seedActivity, seedProducts } from './seed';
import type { ActivityEntry, Product } from './types';

const PRODUCTS_KEY = 'vaultly:products';
const ACTIVITY_KEY = 'vaultly:activity';

export async function getProducts(): Promise<Product[]> {
  const raw = await AsyncStorage.getItem(PRODUCTS_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as Product[];
}

export async function setProducts(products: Product[]) {
  await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

export async function getActivity(): Promise<ActivityEntry[]> {
  const raw = await AsyncStorage.getItem(ACTIVITY_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as ActivityEntry[];
}

export async function setActivity(entries: ActivityEntry[]) {
  await AsyncStorage.setItem(ACTIVITY_KEY, JSON.stringify(entries));
}

export async function seedIfEmpty() {
  const existing = await getProducts();
  if (existing.length > 0) return;
  await setProducts(seedProducts);
  await setActivity(seedActivity);
}

export async function addActivity(entry: ActivityEntry) {
  const existing = await getActivity();
  const next = [entry, ...existing].slice(0, 120);
  await setActivity(next);
}

export async function resetToSeed() {
  await setProducts(seedProducts);
  await setActivity(seedActivity);
}

export function buildId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
