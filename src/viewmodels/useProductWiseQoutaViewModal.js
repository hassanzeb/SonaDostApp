import {useFocusEffect} from '@react-navigation/native';
import {useCallback, useState} from 'react';

const useProductWiseQoutaViewModel = ({route, navigation}) => {
  const {type} = route?.params || {};
  const [qoutaType, setQoutaType] = useState(type);
  useFocusEffect(
    useCallback(() => {
      setQoutaType(type);
    }, [type]),
  );
  const dealerHeaders = [
    {name: 'Dealer Name', key: 'dealer'},
    {name: 'Allocated', key: 'allocated'},
    {name: 'Available', key: 'available'},
    {name: 'Action', key: 'detail'},
  ];

  const productHeaders = [
    {name: 'Product', key: 'product'},
    {name: 'Consumed', key: 'consumed'},
    {name: 'Balance', key: 'balance'},
    {name: 'Allocated', key: 'allocated'},
  ];
  const data = [
    {
      id: 1,
      dealer: 'Tariq Enterprises',
      product: 'Sona Urea',
      balance: 70,
      consumed: 100,
      action: 'icon',
      allocated: 100,
      available: 1470,
    },
    {
      id: 2,
      dealer: 'Tariq Enterprises',
      product: 'Sona Urea',
      balance: 70,
      action: 'icon',
      consumed: 143,
      allocated: 15464,
      available: 1542,
    },
    {
      id: 3,
      dealer: 'Tariq Enterprises',
      product: 'Sona Urea',
      balance: 70,
      action: 'icon',
      consumed: 187,
      allocated: 1243,
      available: 5254,
    },
    {
      id: 4,
      dealer: 'Tariq Enterprises',
      product: 'Sona Urea',
      balance: 70,
      action: 'icon',
      consumed: 176,
      allocated: 4535,
      available: 1234,
    },
    {
      id: 5,
      dealer: 'Tariq Enterprises',
      product: 'Sona Urea',
      balance: 70,
      action: 'icon',
      consumed: 120,
      allocated: 1650,
      available: 1034,
    },
    {
      id: 6,
      dealer: 'Tariq Enterprises',
      product: 'Sona Urea',
      balance: 70,
      action: 'icon',
      consumed: 1020,
      allocated: 3000,
      available: 1450,
    },
  ];
  const handlePress = type => {
    setQoutaType(type);
  };
  return {
    states: {
      headers: qoutaType === 'Dealer' ? dealerHeaders : productHeaders,
      data,
      qoutaType,
    },
    functions: {
      handlePress,
    },
  };
};

export default useProductWiseQoutaViewModel;
