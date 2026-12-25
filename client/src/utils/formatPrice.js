export function formatPrice(price, purpose) {

  if (purpose === 'rent') {
    return `₹${price.toLocaleString('en-IN')}/month`
  }

  if (price >= 10000000) {
    return `₹${Number((price / 10000000).toFixed(2))} Crore`
  }

  if (price >= 100000) {
    return `₹${Number((price / 100000).toFixed(2))} Lakh`
  }

  return `₹${price.toLocaleString('en-IN')}`
}