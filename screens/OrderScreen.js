import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import QuantitySelector from '../components/QuantitySelector';
import { calculateTotalPrice, calculateUnitPrice, formatPrice } from '../utils/price';

export default function OrderScreen({ product, onBack, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const totalPrice = useMemo(() => {
    return calculateTotalPrice(selectedSize, selectedAddOns, quantity);
  }, [selectedSize, selectedAddOns, quantity]);

  const toggleAddOn = (addOn) => {
    const exists = selectedAddOns.some((item) => item.id === addOn.id);

    if (exists) {
      setSelectedAddOns((prev) => prev.filter((item) => item.id !== addOn.id));
    } else {
      setSelectedAddOns((prev) => [...prev, addOn]);
    }
  };

  const handleAdd = () => {
    const unitPrice = calculateUnitPrice(selectedSize, selectedAddOns);

    const cartItem = {
      cartItemId: Date.now().toString(),
      productId: product.id,
      productName: product.name,
      image: product.image,
      selectedSize,
      selectedAddOns,
      quantity,
      unitPrice,
      totalPrice,
    };

    onAddToCart(cartItem);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.description}>{product.description}</Text>

      <View style={styles.block}>
        <Text style={styles.blockTitle}>Select size</Text>
        {product.sizes.map((size) => {
          const active = selectedSize.id === size.id;
          return (
            <TouchableOpacity
              key={size.id}
              style={[styles.optionRow, active && styles.activeOption]}
              onPress={() => setSelectedSize(size)}
            >
              <View style={[styles.radio, active && styles.radioActive]} />
              <Text style={styles.optionText}>{size.name}</Text>
              <Text style={styles.optionPrice}>{formatPrice(size.price)}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.block}>
        <Text style={styles.blockTitle}>Choose add-ons</Text>
        {product.addOns.map((addOn) => {
          const active = selectedAddOns.some((item) => item.id === addOn.id);
          return (
            <TouchableOpacity
              key={addOn.id}
              style={[styles.optionRow, active && styles.activeOption]}
              onPress={() => toggleAddOn(addOn)}
            >
              <View style={[styles.checkbox, active && styles.checkboxActive]}>
                {active ? <Text style={styles.checkText}>✓</Text> : null}
              </View>
              <Text style={styles.optionText}>{addOn.name}</Text>
              <Text style={styles.optionPrice}>{formatPrice(addOn.price)}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footerBox}>
        <View>
          <Text style={styles.blockTitle}>Quantity</Text>
          <QuantitySelector
            quantity={quantity}
            onDecrease={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
            onIncrease={() => setQuantity((prev) => prev + 1)}
          />
        </View>

        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Add {formatPrice(totalPrice)}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  backText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: 18,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#222222',
    marginTop: 14,
  },
  description: {
    color: '#666666',
    marginTop: 8,
    lineHeight: 20,
  },
  block: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginTop: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  blockTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
  },
  activeOption: {
    backgroundColor: '#f8fff3',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#bdbdbd',
    marginRight: 12,
  },
  radioActive: {
    borderColor: '#7ac943',
    backgroundColor: '#7ac943',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#bdbdbd',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    borderColor: '#7ac943',
    backgroundColor: '#7ac943',
  },
  checkText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: '#333333',
  },
  optionPrice: {
    fontSize: 15,
    color: '#7ac943',
    fontWeight: '700',
  },
  footerBox: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginTop: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  addButton: {
    backgroundColor: '#7ac943',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
