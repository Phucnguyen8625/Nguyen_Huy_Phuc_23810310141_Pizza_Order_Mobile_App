import React, { useMemo, useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, View } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import OrderScreen from './screens/OrderScreen';
import CartScreen from './screens/CartScreen';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const totalCartItems = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const totalCartPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.totalPrice, 0);
  }, [cart]);

  const openOrderScreen = (product) => {
    setSelectedProduct(product);
    setScreen('order');
  };

  const openCartScreen = () => {
    setScreen('cart');
  };

  const goHome = () => {
    setScreen('home');
  };

  const addToCart = (newItem) => {
    setCart((prevCart) => {
      const sameIndex = prevCart.findIndex(
        (item) =>
          item.productId === newItem.productId &&
          item.selectedSize.id === newItem.selectedSize.id &&
          JSON.stringify(item.selectedAddOns.map((x) => x.id).sort()) ===
            JSON.stringify(newItem.selectedAddOns.map((x) => x.id).sort())
      );

      if (sameIndex >= 0) {
        const updated = [...prevCart];
        const oldItem = updated[sameIndex];
        const mergedQuantity = oldItem.quantity + newItem.quantity;
        updated[sameIndex] = {
          ...oldItem,
          quantity: mergedQuantity,
          totalPrice: oldItem.unitPrice * mergedQuantity,
        };
        return updated;
      }

      return [...prevCart, newItem];
    });
  };

  const increaseQuantity = (cartItemId) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.cartItemId !== cartItemId) return item;
        const newQuantity = item.quantity + 1;
        return {
          ...item,
          quantity: newQuantity,
          totalPrice: item.unitPrice * newQuantity,
        };
      })
    );
  };

  const decreaseQuantity = (cartItemId) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.cartItemId !== cartItemId) return item;
          const newQuantity = item.quantity - 1;
          return {
            ...item,
            quantity: newQuantity,
            totalPrice: item.unitPrice * newQuantity,
          };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.cartItemId !== cartItemId));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.container}>
        {screen === 'home' && (
          <HomeScreen
            onSelectProduct={openOrderScreen}
            onOpenCart={openCartScreen}
            totalCartItems={totalCartItems}
          />
        )}

        {screen === 'order' && selectedProduct && (
          <OrderScreen
            product={selectedProduct}
            onBack={goHome}
            onAddToCart={(cartItem) => {
              addToCart(cartItem);
              openCartScreen();
            }}
          />
        )}

        {screen === 'cart' && (
          <CartScreen
            cart={cart}
            totalCartItems={totalCartItems}
            totalCartPrice={totalCartPrice}
            onBack={goHome}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeCartItem}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
});
