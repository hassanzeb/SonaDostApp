import Toast from 'react-native-toast-message';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {setAllowNavigation} from '../redux/generalSlice';

const getInitials = name => {
  if (!name) return '';

  const words = name.trim().split(/\s+/);
  const initials = words.map(word => word[0].toUpperCase()).join('');

  return initials;
};
const formatCurrency = amount => {
  // Convert string to number if needed
  const num =
    typeof amount === 'string' ? Number(amount.replace(/,/g, '')) : amount;

  // Check if it's a valid number
  if (typeof num === 'number' && !isNaN(num)) {
    return (
      'PKR ' +
      num.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      })
    );
  }

  return 'PKR 0'; // fallback for invalid or empty input
};

const removeCurrencyPrefix = amount => {
  const num =
    typeof amount === 'string' ? Number(amount.replace(/,/g, '')) : amount;
  if (typeof num === 'number' && !isNaN(num)) {
    return num.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  }
};

const formatToCompactCurrency = value => {
  try {
    if (typeof value !== 'number') value = Number(value);
    if (isNaN(value) || value === null || value === undefined) return '0';
    const absValue = Math.abs(value);
    if (absValue >= 1_000_000_000) {
      return `${(value / 1_000_000_000).toFixed(2)}B`;
    } else if (absValue >= 1_000_000) {
      return `${(value / 1_000_000).toFixed(2)}M`;
    } else if (absValue >= 1_000) {
      return `${(value / 1_000).toFixed(2)}K`;
    } else {
      return value.toFixed(2);
    }
  } catch (err) {
    return '0';
  }
};

const formatNumber = amount => {
  if (amount !== ('' || undefined || null))
    return amount?.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
};

const showToast = ({type, message}) => {
  Toast.show({
    type: type,
    text1: type === 'success' ? 'Success' : 'Error',
    text2: message ?? 'Something went wrong',
  });
};
const cleanNumber = value => {
  const num = parseFloat(value);
  if (isNaN(num)) return value;
  return Number.isInteger(num) ? parseInt(num) : num;
};

const truncate = str => {
  if (str) {
    return str.length > 10 ? str.substring(0, 10) + '...' : str;
  }
};

const fetchPermissions = async dispatch => {
  try {
    let apiData = {
      $format: 'json',
    };
    const res = await get(endpoints.account.permissions, apiData);
    if (res?.d?.results?.length > 0) {
      dispatch(
        setAllowNavigation({
          So: res?.d?.results[0]?.So,
          SoReq: res?.d?.results[0]?.SoReq,
          TopUp: res?.d?.results[0]?.TopUp,
        }),
      );
    }
  } catch (e) {
    console.log('Error', e);
  }
};

const universalSearch = (query, searchableFields, data) => {
  const lowerQuery = query.toLowerCase();
  return data?.filter(item =>
    searchableFields.some(field =>
      item[field]?.toLowerCase().includes(lowerQuery),
    ),
  );
};
const bankPrefix = '1001145186';

export {
  getInitials,
  formatCurrency,
  formatNumber,
  showToast,
  formatToCompactCurrency,
  cleanNumber,
  truncate,
  removeCurrencyPrefix,
  fetchPermissions,
  universalSearch,
  bankPrefix,
};
