const getInitials = name => {
  if (!name) return '';

  const words = name.trim().split(/\s+/);
  const initials = words.map(word => word[0].toUpperCase()).join('');

  return initials;
};
const formatCurrency = amount => {
  if (amount !== ('' || undefined || null))
    return amount?.toLocaleString('en-US', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
};

const formatNumber = amount => {
  if (amount !== ('' || undefined || null))
    return amount?.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
};

export {getInitials, formatCurrency, formatNumber};
