import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';

const useQuotaSummaryViewModel = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const navigation = useNavigation();

  const getQuotaSummary = async () => {
    try {
      setLoading(true);
      let apiData = {
        $filter: `SalesDistrict eq 'GUJ'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.get, apiData);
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

  useFocusEffect(
    useCallback(() => {
      getQuotaSummary();
    }, []),
  );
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

  const onPressView = (e) => navigation.navigate('AvailableQuota',{dealerInfo:e});

  return {
    states: {
      data,
      loading,
      apiData,
    },
    functions: {
      onSelectDate,
      onPressView,
    },
  };
};

export default useQuotaSummaryViewModel;
