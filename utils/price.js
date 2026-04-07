export function calculateUnitPrice(selectedSize, selectedAddOns) {
  const sizePrice = selectedSize ? selectedSize.price : 0;
  const addOnPrice = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  return sizePrice + addOnPrice;
}

export function calculateTotalPrice(selectedSize, selectedAddOns, quantity) {
  return calculateUnitPrice(selectedSize, selectedAddOns) * quantity;
}

export function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}
