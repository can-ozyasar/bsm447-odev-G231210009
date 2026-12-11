export function formatPrice(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '-';
  }

  const abs = Math.abs(value);
  const decimals = abs < 1 ? 4 : 2;
  const formatted = Number(value).toLocaleString('tr-TR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return `${formatted} €`;
}

export function formatLargeNumber(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return '-';
  }

  if (value >= 1e12) {
    return `${(value / 1e12).toFixed(2).replace('.', ',')} Tn €`;
  }
  if (value >= 1e9) {
    return `${(value / 1e9).toFixed(2).replace('.', ',')} Mr €`;
  }
  if (value >= 1e6) {
    return `${(value / 1e6).toFixed(2).replace('.', ',')} Mn €`;
  }
  if (value >= 1e3) {
    return `${(value / 1e3).toFixed(2).replace('.', ',')} B €`;
  }

  return `${value} €`;
}
