/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useRef, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {universalSearch} from '../utils';
import {setErrorModal} from '../redux/generalSlice';

const useSalesOrderRequestViewModel = ({navigation}) => {
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);
  const {allowNavigation} = useSelector(state => state.general);
  const [remarksDetails, setRemarksDetails] = useState('');
  const [showRemarksModal, setShowRemarksModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('Approved');
  const [data, setData] = useState([]);
  const [search, setSearch] = useState(null);
  const [filterData, setFilterData] = useState([]);
  const scrollViewRef = useRef(null);
  const tabs = ['Approved', 'Pending', 'Rejected', 'Expired'];
  const getSalesOrderRequests = async (tab, searchFilter) => {
    try {
      let apiData = {
        $filter: `Customer eq '${user?.CUSTCODE}' and Status eq '${
          tab === 'Pending'
            ? '01'
            : tab === 'Approved'
            ? '02'
            : tab === 'Rejected'
            ? '03'
            : '05'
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
  const onPressOrderNow = item => {
    if (allowNavigation?.So?.toLowerCase() == 'x') {
      dispatch(
        setErrorModal({
          show: true,
          message: 'Sale order creation has been blocked by FFC',
        }),
      );
      return;
    }
    navigation.navigate('OrderSummary', item);
  };
  const onPressRemarks = item => {
    setRemarksDetails(item?.Remarks);
    setShowRemarksModal(true);
  };
  const handleCloseModal = () => setShowRemarksModal(false);
  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToOffset({offset: 0, animated: true});
    }
  };
  const scrollToEnd = () => {
    if (scrollViewRef?.current && data?.length > 0) {
      scrollViewRef?.current?.scrollToEnd({animated: true});
    }
  };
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
      scrollViewRef,
    },
    functions: {
      onPressOrderNow,
      onSelectTab,
      onPressRemarks,
      handleCloseModal,
      setSearch,
      scrollToTop,
      scrollToEnd,
    },
  };
};

export default useSalesOrderRequestViewModel;
