import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { formatPrice } from '../utils/price';
import QuantitySelector from './QuantitySelector';

export default function CartItemCard({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.name}>{item.productName}</Text>
          <TouchableOpacity onPress={() => onRemove(item.cartItemId)}>
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.subText}>Size: {item.selectedSize.name}</Text>
        <Text style={styles.subText}>
          Add-ons:{' '}
          {item.selectedAddOns.length > 0
            ? item.selectedAddOns.map((x) => x.name).join(', ')
            : 'None'}
        </Text>
        <Text style={styles.subText}>Unit price: {formatPrice(item.unitPrice)}</Text>

        <View style={styles.bottomRow}>
          <QuantitySelector
            quantity={item.quantity}
            onDecrease={() => onDecrease(item.cartItemId)}
            onIncrease={() => onIncrease(item.cartItemId)}
          />
          <Text style={styles.total}>{formatPrice(item.totalPrice)}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 92,
    height: 92,
    borderRadius: 12,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#222222',
    marginRight: 8,
  },
  removeText: {
    color: '#d9534f',
    fontWeight: '600',
  },
  subText: {
    color: '#666666',
    marginTop: 4,
    fontSize: 13,
  },
  bottomRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  total: {
    fontSize: 17,
    fontWeight: '700',
    color: '#7ac943',
  },
});
