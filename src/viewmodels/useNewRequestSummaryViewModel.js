import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';

const useOrderRequestViewModel = ({route}) => {
  const {status} = route?.params || {};
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const getSalesOrderRequest = async () => {
    try {
      let apiData = {
        $filter: `SalesGroup eq 'GUJ' and Status eq '${status}'`,
        $format: 'json',
      };
      setLoading(true);
      const res = await get(endpoints.sales.getSalesOrderRequest, apiData);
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
      getSalesOrderRequest();
    }, []),
  );

  return {
    states: {
      data,
      loading,
    },
  };
};

export default useOrderRequestViewModel;
