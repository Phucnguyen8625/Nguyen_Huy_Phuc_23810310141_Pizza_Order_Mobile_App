import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import categories from '../data/categories.json';
import products from '../data/products.json';
import CategoryTabs from '../components/CategoryTabs';
import ProductCard from '../components/ProductCard';

export default function HomeScreen({ onSelectProduct, onOpenCart, totalCartItems }) {
  const [selectedCategoryId, setSelectedCategoryId] = useState(categories[0].id);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => item.categoryId === selectedCategoryId);
  }, [selectedCategoryId]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.shopInfo}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=300&q=80',
            }}
            style={styles.logo}
          />
          <View>
            <Text style={styles.smallText}>Menu</Text>
            <Text style={styles.shopName}>Papa's Pizza</Text>
            <Text style={styles.rating}>⭐ 4.8 • 358 reviews</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.cartButton} onPress={onOpenCart}>
          <Text style={styles.cartButtonText}>Cart ({totalCartItems})</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Categories</Text>
      <CategoryTabs
        categories={categories}
        selectedId={selectedCategoryId}
        onSelect={setSelectedCategoryId}
      />

      <Text style={styles.sectionTitle}>Products</Text>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => onSelectProduct(item)} />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  shopInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 14,
  },
  smallText: {
    color: '#888888',
    fontSize: 13,
  },
  shopName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222222',
    marginTop: 2,
  },
  rating: {
    color: '#666666',
    marginTop: 4,
  },
  cartButton: {
    marginTop: 14,
    backgroundColor: '#7ac943',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  cartButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 10,
  },
  listContent: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
});
