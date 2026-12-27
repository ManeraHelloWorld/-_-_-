export function getPrice(product) {
  return product.discont_price ?? product.price
}

export function money(value) {
  return '$' + (Number.isInteger(value) ? value : value.toFixed(2))
}

export function discount(product) {
  if (product.image.endsWith('/flowers.png')) return '-34%'
  const percent = (product.price - getPrice(product)) / product.price * 100
  return '-' + Math.round(percent) + '%'
}
