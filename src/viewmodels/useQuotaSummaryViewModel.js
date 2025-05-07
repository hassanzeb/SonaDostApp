/* eslint-disable react-hooks/exhaustive-deps */
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {useCallback, useEffect, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {universalSearch} from '../utils';

const useQuotaSummaryViewModel = ({route}) => {
  const {selectedBar} = route?.params || {};
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const navigation = useNavigation();
  const [search, setSearch] = useState(null);
  const [filterData, setFilterData] = useState([]);

  const getQuotaSummary = async () => {
    try {
      setLoading(true);
      let apiData = {
        $filter: `SalesDistrict eq '${user?.SalesGroup}'`,
        $format: 'json',
      };
      let key = selectedBar ? 'getBothDealerAndProdut' : 'getDealerWise';
      const res = await get(endpoints.quota[key], apiData);
      if (res?.d?.results?.length > 0) {
        if (!selectedBar) {
          setData(res?.d?.results);
          return;
        }
        let filterDataBasedOnProduct = res?.d?.results?.filter(
          item => item?.Material === selectedBar?.material,
        );
        const grouped = {};
        filterDataBasedOnProduct.forEach(item => {
          const customer = item?.Customer || 'UNKNOWN';
          const name = item?.CustomerName || 'N/A';
          const allocated = parseFloat(item?.Allocated) || 0;
          const available = parseFloat(item?.Available) || 0;
          const consumed = parseFloat(item?.Consumed) || 0;

          if (!grouped[customer]) {
            grouped[customer] = {
              Customer: customer,
              CustomerName: name,
              Allocated: allocated,
              Available: available,
              Consumed: consumed,
            };
          } else {
            grouped[customer].Allocated += allocated;
            grouped[customer].Available += available;
            grouped[customer].Consumed += consumed;
          }
        });
        const result = Object.values(grouped).map(item => ({
          ...item,
          Allocated: item?.Allocated?.toFixed(3),
          Available: item?.Available?.toFixed(3),
          Consumed: item?.Consumed?.toFixed(3),
        }));
        setData(result);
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
  console.log(search);
  useEffect(() => {
    if (search !== null) {
      setLoading(true);
      const delayDebounceFn = setTimeout(() => {
        if (search === '') {
          setFilterData([]);
        } else {
          let searchData = universalSearch(
            search,
            ['Customer', 'Name', 'CustomerName'],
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
  const onPressView = (_data, product) => {
    if (product) {
      navigation.navigate('AvailableQuota', {data: _data, product});
    } else {
      navigation.navigate('AvailableQuotaForAllProducts', {data: _data});
    }
  };

  return {
    states: {
      data,
      loading,
      selectedBar,
      search,
      filterData,
    },
    functions: {
      onPressView,
      setSearch,
    },
  };
};

export default useQuotaSummaryViewModel;
