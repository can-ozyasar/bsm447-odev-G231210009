import React from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSaved } from '../context/SavedContext';
import { formatPrice } from '../utils/format';

export default function SavedScreen({ navigation }) {
  const { savedCoins } = useSaved();

  function renderItem({ item }) {
    return (
      <Pressable
        style={styles.card}
        onPress={() => navigation.navigate('Detay', { coin: item })}
      >
        <Text style={styles.rank}>{item.market_cap_rank}</Text>
        <Image source={{ uri: item.image }} style={styles.logo} />
        <View style={styles.nameContainer}>
          <Text style={styles.name}>{item.name}</Text>
        </View>
        <Text style={styles.price}>{formatPrice(item.current_price)}</Text>
      </Pressable>
    );
  }

  if (savedCoins.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Henüz kaydedilen coin yok.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={savedCoins}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#64748b',
  },
  listContent: {
    padding: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 12,
    marginBottom: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  rank: {
    width: 28,
    fontSize: 14,
    fontWeight: '700',
    color: '#64748b',
  },
  logo: {
    width: 34,
    height: 34,
    marginRight: 12,
  },
  nameContainer: {
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
});
