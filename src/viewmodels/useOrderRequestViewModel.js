import {useCallback, useEffect, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {universalSearch} from '../utils';

const useOrderRequestViewModel = ({navigation, route}) => {
  const {user} = useSelector(state => state.auth);
  const {status} = route?.params || {};
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [search, setSearch] = useState(null);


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

  useEffect(() => {
    if (search !== null) {
      setLoading(true);
      const delayDebounceFn = setTimeout(() => {
        if (search === '') {
          setFilterData([]);
        } else {
          let searchData = universalSearch(
            search,
            ['ReqId', 'CustomerDesc', 'ProductDesc'],
            data,
          );
          setFilterData(searchData);
        }
        setLoading(false);
      }, 1000);
      return () => {
        clearTimeout(delayDebounceFn);
      };
    }
  }, [search]);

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
      search,
      filterData,
    },
    functions: {
      onPressView,
      setSearch,
    },
  };
};

export default useOrderRequestViewModel;
