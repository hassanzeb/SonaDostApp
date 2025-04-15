import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';

const useQuotaSummaryViewModel = () => {
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation();

  const getQuotaSummary = async () => {
    try {
      setLoading(true);
      let apiData = {
        $filter: `SalesDistrict eq 'GUJ'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.get, apiData);
      console.log('RESs', res);
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getQuotaSummary();
    }, []),
  );
  const data = [
    {
      id: 1,
      dealerId: 'Tariq Enterprises (1006635)',
      allocatedQuota: '1000 MT',
      availableQuota: '580 MT',
    },
    {
      id: 2,
      dealerId: 'Tariq Enterprises (1006635)',
      allocatedQuota: '1000 MT',
      availableQuota: '580 MT',
    },
    {
      id: 3,
      dealerId: 'Tariq Enterprises (1006635)',
      allocatedQuota: '1000 MT',
      availableQuota: '580 MT',
    },
    {
      id: 4,
      dealerId: 'Tariq Enterprises (1006635)',
      allocatedQuota: '1000 MT',
      availableQuota: '580 MT',
    },
    {
      id: 5,
      dealerId: 'Tariq Enterprises (1006635)',
      allocatedQuota: '1000 MT',
      availableQuota: '580 MT',
    },
    {
      id: 6,
      dealerId: 'Tariq Enterprises (1006635)',
      allocatedQuota: '1000 MT',
      availableQuota: '580 MT',
    },
    {
      id: 7,
      dealerId: 'Tariq Enterprises (1006635)',
      allocatedQuota: '1000 MT',
      availableQuota: '580 MT',
    },
  ];
  const [apiData, setApiData] = useState({
    type: null,
    from: null,
    to: null,
  });
  const onSelectDate = (date, type) => {
    if (type === 'from') {
      setApiData({...apiData, from: date});
    } else {
      setApiData({...apiData, to: date});
    }
  };

  const onPressView = () => navigation.navigate('AvailableQuota');

  return {
    states: {
      data,
      apiData,
    },
    functions: {
      onSelectDate,
      onPressView,
    },
  };
};

export default useQuotaSummaryViewModel;
