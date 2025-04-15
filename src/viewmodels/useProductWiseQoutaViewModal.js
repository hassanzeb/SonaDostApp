import {useFocusEffect} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';

const useProductWiseQoutaViewModel = ({route}) => {
  const {type} = route?.params || {};
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [qoutaType, setQoutaType] = useState(type);
  useFocusEffect(
    useCallback(() => {
      setQoutaType(type);
      if (type === 'Product') {
        getQuotaSummary();
      }
    }, [type]),
  );

  const getQuotaSummary = async () => {
    try {
      setLoading(true);
      let apiData = {
        $filter: `SalesDistrict eq'GUJ'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.get, apiData);
      console.log(res?.d?.results);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
      } else {
        setData([]);
      }
    } catch (e) {
      setData([]);
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  const calculateSum = () => {
    let totalAllocated = 0;
    let totalAvaiable = 0;
    let totalConsumed = 0;
    if (type === 'Product' || qoutaType === 'Product') {
      data?.forEach(quota => {
        totalAllocated += parseFloat(quota?.Allocated);
        totalAvaiable += parseFloat(quota?.Available);
        totalConsumed += parseFloat(quota?.Consumed);
      });
    }
    return {
      totalAllocated: totalAllocated?.toFixed('2'),
      totalAvaiable: totalAvaiable?.toFixed('2'),
      totalConsumed: totalConsumed?.toFixed('2'),
    };
  };
  const dealerHeaders = [
    {name: 'Dealer Name', key: 'dealer'},
    {name: 'Allocated', key: 'allocated'},
    {name: 'Available', key: 'available'},
    {name: 'Action', key: 'detail'},
  ];

  const productHeaders = [
    {name: 'Product', key: 'MatDesc'},
    {name: 'Consumed', key: 'Consumed'},
    {name: 'Balance', key: 'Available'},
    {name: 'Allocated', key: 'Allocated'},
  ];

  const handlePress = type => {
    setData([]);
    setQoutaType(type);
    if (type === 'Product') {
      getQuotaSummary();
    }
  };
  return {
    states: {
      headers: qoutaType === 'Dealer' ? dealerHeaders : productHeaders,
      data,
      qoutaType,
      loading,
    },
    functions: {
      handlePress,
      calculateSum,
    },
  };
};

export default useProductWiseQoutaViewModel;
