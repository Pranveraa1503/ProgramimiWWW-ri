export function isValid(raw) {
  if (raw && raw.trim() !== '') {
    if (raw.length <= 10 && raw.length >= 1 && Number.isInteger(Number(raw))) {
      return true;
    }
  }
  return false;
}

export function finalPrice(item, quantity) {
  item.amount = item.amount * quantity;
  if (item.amount <= 50) {
    return item.amount *0.5;
  }
  return item.amount;
}
