import React, { useMemo, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { CATALOG_PRODUCTS, CategoryName } from '../data/catalog';

export default function CategoryProductsScreen({ navigation, route }: any) {
  const category: CategoryName =
    route?.params?.category || 'Fresh Fruits & Vegetable';
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const items = useMemo(
    () => CATALOG_PRODUCTS.filter((item) => item.category === category),
    [category]
  );

  const toggleAdd = (id: string) => {
    setAddedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {category}
        </Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.countLabel}>{items.length} products</Text>

        <View style={styles.grid}>
          {items.map((item) => {
            const isAdded = !!addedIds[item.id];
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.card}
                activeOpacity={0.85}
                onPress={() =>
                  navigation.navigate('ProductDetails', { product: item })
                }
              >
                <View style={styles.imageBox}>
                  <Text style={styles.emoji}>{item.image}</Text>
                </View>

                <Text style={styles.name} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.unit} numberOfLines={1}>
                  {item.unit}
                </Text>

                <View style={styles.footer}>
                  <Text style={styles.price}>{item.price}</Text>
                  <TouchableOpacity
                    style={[styles.addBtn, isAdded && styles.addBtnActive]}
                    onPress={(e) => {
                      e.stopPropagation();
                      toggleAdd(item.id);
                    }}
                  >
                    <Text style={styles.addText}>{isAdded ? '✓' : '+'}</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F3F2',
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: { fontSize: 28, color: '#181725', fontWeight: '600' },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#181725',
  },
  placeholder: { width: 36 },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 32,
  },
  countLabel: {
    fontSize: 13,
    color: '#7C7C7C',
    fontWeight: '600',
    marginBottom: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
  },
  card: {
    width: '48.2%',
    borderWidth: 1,
    borderColor: '#E2E2E2',
    borderRadius: 18,
    padding: 14,
    backgroundColor: '#FFF',
  },
  imageBox: {
    height: 86,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  emoji: { fontSize: 48 },
  name: { fontSize: 15, fontWeight: 'bold', color: '#181725' },
  unit: { fontSize: 12, color: '#7C7C7C', marginTop: 4 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  price: { fontSize: 17, fontWeight: 'bold', color: '#181725' },
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: '#53B175',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnActive: { backgroundColor: '#3A8E58' },
  addText: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    lineHeight: 24,
  },
});