import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';

const useOrderRequestViewModel = ({navigation, route}) => {
  const {user} = useSelector(state => state.auth);
  const {status} = route?.params || {};
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const getSalesOrderRequest = async () => {
    try {
      let apiData = {
        $filter: `SalesGroup eq '${user?.SalesGroup}' and Status eq '${status}'`,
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

  const onPressView = item => {
    navigation.navigate('RequestForApproval', item);
  };

  return {
    states: {
      data,
      loading,
    },
    functions: {
      onPressView,
    },
  };
};

export default useOrderRequestViewModel;
