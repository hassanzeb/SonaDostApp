import {useFocusEffect} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';

const useProductWiseQoutaViewModel = ({route}) => {
  const {user} = useSelector(state => state.auth);
  const {type} = route?.params || {};
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [qoutaType, setQoutaType] = useState(type);
  useFocusEffect(
    useCallback(() => {
      setQoutaType(type);
      getQuotaSummary(type);
    }, [type]),
  );

  const getQuotaSummary = async type => {
    try {
      setLoading(true);
      let apiData = {
        $filter: `SalesDistrict eq '${user?.SalesGroup}'`,
        $format: 'json',
      };
      const _type = type === 'Product' ? 'getProductWise' : 'getDealerWise';
      const res = await get(endpoints.quota[_type], apiData);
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
    data?.forEach(quota => {
      totalAllocated += parseFloat(quota?.Allocated);
      totalAvaiable += parseFloat(quota?.Available);
      totalConsumed += parseFloat(quota?.Consumed);
    });
    return {
      totalAllocated: totalAllocated?.toFixed('2'),
      totalAvaiable: totalAvaiable?.toFixed('2'),
      totalConsumed: totalConsumed?.toFixed('2'),
    };
  };
  const dealerHeaders = [
    {name: 'Dealer Name', key: 'Name'},
    {name: 'Consumed', key: 'Consumed'},
    {name: 'Available', key: 'Available'},
    {name: 'Allocated', key: 'Allocated'},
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
    getQuotaSummary(type);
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
