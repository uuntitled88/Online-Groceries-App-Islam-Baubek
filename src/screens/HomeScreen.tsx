import React, { useCallback, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { CATALOG_PRODUCTS } from '../data/catalog';
import { DEFAULT_ADDRESS, loadAddress } from '../utils/userStorage';

export default function HomeScreen({ navigation }: any) {
  const [address, setAddress] = useState(DEFAULT_ADDRESS);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  useFocusEffect(
    useCallback(() => {
      let active = true;
      loadAddress().then((savedAddr) => {
        if (active) {
          setAddress(savedAddr);
        }
      });
      return () => {
        active = false;
      };
    }, [])
  );

  const handleAdd = (id: string) => {
    setAddedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Location */}
        <TouchableOpacity
          style={styles.locationRow}
          onPress={() => navigation.navigate('DeliveryAddress')}
        >
          <Text style={styles.pinIcon}>📍</Text>
          <Text style={styles.locationText} numberOfLines={1}>
            {address}
          </Text>
        </TouchableOpacity>

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>All Products</Text>
          <Text style={styles.countText}>{CATALOG_PRODUCTS.length} items</Text>
        </View>

        {/* Vertical Grid of All Products */}
        <View style={styles.grid}>
          {CATALOG_PRODUCTS.map((item) => {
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
                  {item.image.startsWith('http') ? (
                    <Image
                      source={{ uri: item.image }}
                      style={styles.productImage}
                      resizeMode="contain"
                    />
                  ) : (
                    <Text style={styles.emojiImage}>{item.image}</Text>
                  )}
                </View>

                <Text style={styles.productName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.productUnit} numberOfLines={1}>
                  {item.unit}
                </Text>

                <View style={styles.cardFooter}>
                  <Text style={styles.productPrice}>{item.price}</Text>
                  <TouchableOpacity
                    style={[styles.addButton, isAdded && styles.addButtonActive]}
                    onPress={(e) => {
                      e.stopPropagation();
                      handleAdd(item.id);
                    }}
                  >
                    <Text style={styles.addIcon}>{isAdded ? '✓' : '+'}</Text>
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
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 32,
  },
  locationRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
    paddingHorizontal: 12,
  },
  pinIcon: { fontSize: 16 },
  locationText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4C4F4D',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#181725',
  },
  countText: {
    fontSize: 14,
    color: '#7C7C7C',
    fontWeight: '600',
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
    height: 92,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  emojiImage: { fontSize: 52 },
  productImage: { width: 84, height: 84 },
  productName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#181725',
  },
  productUnit: {
    fontSize: 12,
    color: '#7C7C7C',
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  productPrice: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#181725',
  },
  addButton: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: '#53B175',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonActive: {
    backgroundColor: '#3A8E58',
  },
  addIcon: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    lineHeight: 24,
  },
});