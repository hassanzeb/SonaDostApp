/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {universalSearch} from '../utils';

const useSalesOrderRequestViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [remarksDetails, setRemarksDetails] = useState('');
  const [showRemarksModal, setShowRemarksModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Approved');
  const [data, setData] = useState([]);
  const [search, setSearch] = useState(null);
  const [filterData, setFilterData] = useState([]);
  const tabs = ['Approved', 'Pending', 'Rejected'];
  const getSalesOrderRequests = async (tab, searchFilter) => {
    try {
      let apiData = {
        $filter: `Customer eq '${user?.CUSTCODE}' and Status eq '${
          tab === 'Pending' ? '01' : tab === 'Approved' ? '02' : '03'
        }'`,
        $format: 'json',
      };
      setLoading(true);
      let res = await get(
        endpoints.sales.getSalesOrderRequest,
        searchFilter ? searchFilter : apiData,
      );
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
      } else {
        setData([]);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getSalesOrderRequests('Approved');
      return () => {
        setData([]);
        setSearch(null);
        setSelectedStatus('Approved');
      };
    }, []),
  );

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

  const onSelectTab = tab => {
    setData([]);
    setSelectedStatus(tab);
    setSearch(null);
    getSalesOrderRequests(tab);
  };
  const onPressOrderNow = item => navigation.navigate('OrderSummary', item);
  const onPressRemarks = item => {
    setRemarksDetails(item?.Remarks);
    setShowRemarksModal(true);
  };
  const handleCloseModal = () => setShowRemarksModal(false);

  return {
    states: {
      data,
      selectedStatus,
      showRemarksModal,
      remarksDetails,
      loading,
      tabs,
      search,
      filterData,
    },
    functions: {
      onPressOrderNow,
      onSelectTab,
      onPressRemarks,
      handleCloseModal,
      setSearch,
    },
  };
};

export default useSalesOrderRequestViewModel;
