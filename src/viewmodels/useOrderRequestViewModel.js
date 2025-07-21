/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useEffect, useRef, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {universalSearch} from '../utils';
import {setErrorModal} from '../redux/generalSlice';

const useOrderRequestViewModel = ({navigation, route}) => {
  const scrollViewRef = useRef(null);
  const dispatch = useDispatch();
  const {allowNavigation} = useSelector(state => state.general);
  const {user} = useSelector(state => state.auth);
  const {status, showAllTypes} = route?.params || {};
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [search, setSearch] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [type, setType] = useState(null);
  const [message, setMessage] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [approveRejectLoading, setApproveRejectLoading] = useState(false);

  const getSalesOrderRequest = async () => {
    try {
      let apiData = {
        $filter: showAllTypes
          ? `SalesGroup eq '${user?.SalesGroup}'`
          : `SalesGroup eq '${user?.SalesGroup}' and Status eq '${status}'`,
        $format: 'json',
      };
      setLoading(true);
      const res = await get(endpoints.sales.getSalesOrderRequest, apiData);
      if (res?.d?.results?.length > 0) {
        setData(
          showAllTypes
            ? res?.d?.results?.filter(record => record?.Status !== '01')
            : res?.d?.results,
        );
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

  const onPressApproveReject = async (item, _status) => {
    setShowConfirmationModal(true);
    setType(_status);
    setSelectedItem(item);
  };

  const onPressNo = () => {
    setShowConfirmationModal(false);
    setSelectedItem(null);
    setType(null);
  };

  const onCloseSuccessModal = () => {
    setShowSuccessModal(false);
  };
  const onPressView = item => {
    navigation.navigate('RequestForApproval', item);
  };

  const sendEmail = async (dealer, _type, reqId) => {
    let apiData = {
      Dealer: dealer,
      Type: _type,
      Reqid: reqId,
    };
    try {
      await post(endpoints.sales.sorEmail, apiData);
    } catch (e) {
      console.log('Error', e);
    }
  };

  const onPressYes = async () => {
    setShowConfirmationModal(false);
    try {
      if (allowNavigation?.So?.toLowerCase() === 'x') {
        throw new Error('Sale Order Creation has been blocked by FFC');
      }
      let apiData = {
        ReqId: selectedItem?.ReqId,
        Product: selectedItem?.Product,
        Customer: selectedItem?.Customer,
        Deliverytype: selectedItem?.Deliverytype,
        PaymentMode: selectedItem?.PaymentMode,
        SalesOfficer: user?.PNO,
        Location: selectedItem?.Location,
        Store: selectedItem?.Store,
        Quantity: selectedItem?.Quantity,
        Status: type === 'Approve' ? '02' : '03',
        ChangedObjects: selectedItem?.ChangedObjects,
      };
      if (selectedItem?.Remarks) {
        apiData.Remarks = selectedItem?.Remarks;
      }
      if (selectedItem?.PayTerm) {
        apiData.PayTerm = selectedItem?.PayTerm;
      }
      if (selectedItem?.Location === '01') {
        delete apiData.Store;
      }

      setApproveRejectLoading(true);
      const res = await post(endpoints.sales.createOrderRequest, apiData);
      if (
        res?.d?.Msg === 'Sales Order Request Approved Successfully' ||
        res?.d?.Msg === 'Sales Order Request Rejected Successfully'
      ) {
        setMessage(res?.d?.Msg);
        setShowSuccessModal(true);
        setSearch('');
        getSalesOrderRequest();
        sendEmail(
          selectedItem?.Customer,
          type === 'Approve' ? 'A' : 'R',
          selectedItem?.ReqId,
        );
        setSelectedItem(null);
        setType(null);
        return;
      }
      throw new Error(res?.d?.Msg);
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    } finally {
      setApproveRejectLoading(false);
    }
  };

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
      loading,
      search,
      filterData,
      selectedItem,
      type,
      showConfirmationModal,
      approveRejectLoading,
      message,
      showSuccessModal,
      scrollViewRef,
    },
    functions: {
      onPressView,
      setSearch,
      onPressApproveReject,
      onPressNo,
      onPressYes,
      onCloseSuccessModal,
      scrollToTop,
      scrollToEnd,
    },
  };
};

export default useOrderRequestViewModel;
