import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSaved } from '../context/SavedContext';
import { formatLargeNumber, formatPrice } from '../utils/format';

export default function DetailScreen({ route }) {
  const coin = route.params?.coin;
  const { isSaved, toggleSave } = useSaved();

  if (!coin) {
    return null;
  }

  const saved = isSaved(coin.id);
  const change = coin.price_change_percentage_24h;
  const isPositive = change !== null && change !== undefined && change >= 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerCard}>
        <Image source={{ uri: coin.image }} style={styles.logo} />
        <Text style={styles.name}>{coin.name}</Text>
        <Text style={styles.price}>{formatPrice(coin.current_price)}</Text>

        {change !== null && change !== undefined && (
          <Text style={[styles.change, isPositive ? styles.positive : styles.negative]}>
            {isPositive ? '▲' : '▼'} %{Math.abs(change).toFixed(2).replace('.', ',')} (24s)
          </Text>
        )}
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.row}>
          <Text style={styles.label}>24s En Yüksek</Text>
          <Text style={styles.value}>{formatPrice(coin.high_24h)}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>24s En Düşük</Text>
          <Text style={styles.value}>{formatPrice(coin.low_24h)}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Piyasa Değeri</Text>
          <Text style={styles.value}>{formatLargeNumber(coin.market_cap)}</Text>
        </View>

        <View style={[styles.row, styles.lastRow]}>
          <Text style={styles.label}>24s Hacim</Text>
          <Text style={styles.value}>{formatLargeNumber(coin.total_volume)}</Text>
        </View>
      </View>

      <Pressable
        style={[styles.saveButton, saved ? styles.removeButton : styles.addButton]}
        onPress={() => toggleSave(coin)}
      >
        <Text style={styles.saveButtonText}>
          {saved ? 'Kaydedilenlerden Çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8fafc',
    flexGrow: 1,
  },
  headerCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 16,
  },
  logo: {
    width: 72,
    height: 72,
    marginBottom: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 8,
  },
  change: {
    fontSize: 15,
    fontWeight: '700',
  },
  positive: {
    color: '#16a34a',
  },
  negative: {
    color: '#dc2626',
  },
  detailsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    fontSize: 15,
    color: '#64748b',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  saveButton: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#0f172a',
  },
  removeButton: {
    backgroundColor: '#dc2626',
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
