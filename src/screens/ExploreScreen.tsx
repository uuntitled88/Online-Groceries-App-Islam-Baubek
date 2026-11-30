import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { CATALOG_PRODUCTS, CATEGORIES } from '../data/catalog';

export default function ExploreScreen({ navigation }: any) {
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CATALOG_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Find Products</Text>

        {/* Search Input */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
            placeholder="Search store"
            placeholderTextColor="#7C7C7C"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Text style={styles.clearText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Search Results */}
        {query.trim().length > 0 ? (
          <View style={styles.searchResults}>
            <Text style={styles.resultsTitle}>
              Results ({filteredProducts.length})
            </Text>
            {filteredProducts.length === 0 ? (
              <Text style={styles.emptyText}>No products found</Text>
            ) : (
              filteredProducts.map((product) => (
                <TouchableOpacity
                  key={product.id}
                  style={styles.resultRow}
                  onPress={() =>
                    navigation.navigate('ProductDetails', { product })
                  }
                >
                  <Text style={styles.resultEmoji}>{product.image}</Text>
                  <View style={styles.resultInfo}>
                    <Text style={styles.resultName}>{product.name}</Text>
                    <Text style={styles.resultCategory}>
                      {product.category} • {product.unit}
                    </Text>
                  </View>
                  <Text style={styles.resultPrice}>{product.price}</Text>
                </TouchableOpacity>
              ))
            )}
          </View>
        ) : (
          /* Categories Grid */
          <View style={styles.grid}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.name}
                style={[
                  styles.categoryCard,
                  {
                    backgroundColor: cat.bgColor,
                    borderColor: cat.borderColor,
                  },
                ]}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate('CategoryProducts', {
                    category: cat.name,
                  })
                }
              >
                <Text style={styles.categoryIcon}>{cat.icon}</Text>
                <Text style={styles.categoryName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 32,
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#181725',
    textAlign: 'center',
    marginBottom: 18,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F3F2',
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
    gap: 10,
  },
  searchIcon: { fontSize: 16 },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#181725',
  },
  clearText: {
    fontSize: 16,
    color: '#7C7C7C',
    paddingHorizontal: 4,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  categoryCard: {
    width: '48.2%',
    minHeight: 168,
    borderWidth: 1,
    borderRadius: 18,
    padding: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 46,
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#181725',
    textAlign: 'center',
  },
  searchResults: { gap: 10 },
  resultsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#181725',
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 14,
    color: '#7C7C7C',
    paddingVertical: 16,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E2E2',
    borderRadius: 14,
    gap: 12,
  },
  resultEmoji: { fontSize: 30 },
  resultInfo: { flex: 1 },
  resultName: { fontSize: 15, fontWeight: '700', color: '#181725' },
  resultCategory: { fontSize: 12, color: '#7C7C7C', marginTop: 2 },
  resultPrice: { fontSize: 15, fontWeight: 'bold', color: '#181725' },
});