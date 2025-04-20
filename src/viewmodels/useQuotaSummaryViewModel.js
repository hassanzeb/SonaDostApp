import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';

const useQuotaSummaryViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const navigation = useNavigation();

  const getQuotaSummary = async () => {
    try {
      setLoading(true);
      let apiData = {
        $filter: `SalesDistrict eq '${user?.SalesGroup}'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.getDealerWise, apiData);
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

  const onPressView = e =>
    navigation.navigate('AvailableQuota', {dealerInfo: e});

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

export default useQuotaSummaryViewModel;
