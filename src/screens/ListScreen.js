import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatPrice } from '../utils/format';

const API_URL =
  'https://api.coingecko.com/api/v3/coins/markets?per_page=30&vs_currency=eur&page=1';

export default function ListScreen({ navigation }) {
  const [coins, setCoins] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    fetchCoins();
  }, []);

  async function fetchCoins() {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch(API_URL);
      if (response.status === 429) {
        setErrorMsg('CoinGecko istek limiti aşıldı, biraz bekleyip tekrar deneyin.');
        return;
      }
      if (!response.ok) {
        setErrorMsg('Veri alınamadı (Hata kodu: ' + response.status + ')');
        return;
      }
      const data = await response.json();
      setCoins(Array.isArray(data) ? data : []);
    } catch (err) {
      setErrorMsg('Bağlantı yok. İnternetinizi kontrol edip tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  }

  const filteredCoins = coins.filter((item) =>
    (item.name || '').toLowerCase().includes(searchText.toLowerCase())
  );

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

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0f172a" />
        <Text style={styles.infoText}>Veriler yükleniyor...</Text>
      </View>
    );
  }

  if (errorMsg) {
    return (
      <View style={styles.center}>
        <Ionicons name="cloud-offline-outline" size={48} color="#dc2626" style={styles.errorIcon} />
        <Text style={styles.errorText}>{errorMsg}</Text>
        <Pressable style={styles.retryButton} onPress={fetchCoins}>
          <Text style={styles.retryText}>Tekrar Dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Coin ara..."
        placeholderTextColor="#94a3b8"
        value={searchText}
        onChangeText={setSearchText}
        autoCapitalize="none"
        autoCorrect={false}
      />

      <FlatList
        data={filteredCoins}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptySearchText}>Sonuç bulunamadı.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8fafc',
  },
  infoText: {
    marginTop: 10,
    fontSize: 15,
    color: '#475569',
  },
  errorIcon: {
    marginBottom: 10,
  },
  errorText: {
    fontSize: 15,
    color: '#dc2626',
    textAlign: 'center',
    marginBottom: 14,
  },
  retryButton: {
    backgroundColor: '#0f172a',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  searchInput: {
    backgroundColor: '#ffffff',
    margin: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    fontSize: 15,
    color: '#0f172a',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 16,
  },
  emptySearchText: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: 15,
    marginTop: 24,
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
