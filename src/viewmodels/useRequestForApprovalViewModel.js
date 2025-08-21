import {useCallback, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {cleanNumber, formatCurrency} from '../utils';
import {setErrorModal} from '../redux/generalSlice';
import {useDispatch, useSelector} from 'react-redux';
import moment from 'moment';
import {COLORS} from '../theme/colors';
import {InteractionManager} from 'react-native';

const useRequestForApprovalViewModel = ({route, navigation}) => {
  const {allowNavigation} = useSelector(state => state.general);
  const {user} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigation();
  const item = route?.params || {};
  const [isOrderExpanded, setIsOrderExpanded] = useState(true);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [remarksLoading, setRemarksLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState('');
  const [approveRejectLoading, setApproveRejectLoading] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState({
    show: false,
    type: null,
    status: null,
  });

  useFocusEffect(
    useCallback(() => {
      getSoRequestDetails();
    }, []),
  );

  const onPressSave = async () => {
    let apiData = {
      ReqId: data?.ReqId,
      Product: data?.Product,
      Customer: data?.Customer,
      Deliverytype: data?.Deliverytype ?? '--',
      PaymentMode: data?.PaymentMode,
      SalesOfficer: user?.PNO,
      Location: data?.Location,
      Store: data?.Store,
      Quantity: data?.Quantity,
      Status: data?.Status,
      Remarks: data?.Remarks,
      ChangedObjects: data?.ChangedObjects,
    };
    if (data?.Location === '01') {
      delete apiData.Store;
    }
    if (data?.PayTerm) {
      apiData.PayTerm = data?.PayTerm;
    }
    try {
      if (!data?.Remarks) {
        throw new Error('Please Enter Remarks to Save');
      }
      InteractionManager.runAfterInteractions(() => {
        setRemarksLoading(true);
      });
      const res = await post(endpoints.sales.createOrderRequest, apiData);
      if (res?.d?.Msg === 'Sales Order Request Updated Successfully') {
        InteractionManager.runAfterInteractions(() => {
          setTimeout(() => {
            setMessage(res?.d?.Msg);
            setShowModal(true);
            sendEmail(data?.Customer, 'U', data?.ReqId);
          }, 200);
        });
        return;
      }
      throw new Error(res?.d?.Msg);
    } catch (e) {
      InteractionManager.runAfterInteractions(() => {
        dispatch(setErrorModal({show: true, message: e?.message}));
      });
    } finally {
      setRemarksLoading(false);
    }
  };

  const onCloseModal = () => {
    setShowModal(false);
    navigation.goBack();
  };

  const handleConfirmation = ({type, show = false, status = null}) => {
    if (!show) {
      setConfirmationModal({show: false, type: null, status: null});
    } else {
      setConfirmationModal({show, type, status});
    }
  };

  const onPressYes = () => {
    if (confirmationModal?.type === 'remarks') {
      onPressSave();
      return;
    }
    if (
      confirmationModal?.type === 'accept' ||
      confirmationModal?.type === 'reject'
    ) {
      onPressApproveReject();
      return;
    }
  };

  const onChangeText = text => {
    let temp = {...data};
    temp.Remarks = text;
    setData(temp);
  };

  const changedFields =
    typeof data?.ChangedObjects === 'string'
      ? data?.ChangedObjects?.split('-')
      : [];

  const isHighlighted = key => changedFields.includes(key);

  const onPressEdit = () => navigation.navigate('UpdateRequestOrder', {data});

  const getSoRequestDetails = async () => {
    try {
      let apiData = {
        $filter: `ReqId eq '${item?.ReqId}' `,
        $format: 'json',
      };
      setLoading(true);
      const res = await get(endpoints.sales.getSalesOrderRequest, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results[0]);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  const sendEmail = async (dealer, type, reqId) => {
    let apiData = {
      Dealer: dealer,
      Type: type,
      Reqid: reqId,
    };
    console.log(apiData);
    try {
      await post(endpoints.sales.sorEmail, apiData);
    } catch (e) {
      console.log('Error', e);
    }
  };

  const onPressApproveReject = async () => {
    try {
      if (allowNavigation?.So?.toLowerCase() == 'x') {
        throw new Error('Sale Order Creation has been blocked by FFC');
      }
      let apiData = {
        ReqId: data?.ReqId,
        Product: data?.Product,
        Customer: data?.Customer,
        Deliverytype: data?.Deliverytype,
        PaymentMode: data?.PaymentMode,
        SalesOfficer: user?.PNO,
        Location: data?.Location,
        Store: data?.Store,
        Quantity: data?.Quantity,
        Status: confirmationModal?.status,
        ChangedObjects: data?.ChangedObjects,
      };
      if (data?.Remarks) {
        apiData.Remarks = data?.Remarks;
      }
      if (data?.PayTerm) {
        apiData.PayTerm = data?.PayTerm;
      }
      if (data?.Location === '01') {
        delete apiData.Store;
      }
      InteractionManager.runAfterInteractions(() => {
        setApproveRejectLoading(true);
      });
      const res = await post(endpoints.sales.createOrderRequest, apiData);
      if (
        res?.d?.Msg === 'Sales Order Request Approved Successfully' ||
        res?.d?.Msg == 'Sales Order Request Rejected Successfully'
      ) {
        InteractionManager.runAfterInteractions(() => {
          setTimeout(() => {
            setMessage(res?.d?.Msg);
            setShowModal(true);
            sendEmail(
              data?.Customer,
              confirmationModal?.status == '02' ? 'A' : 'R',
              data?.ReqId,
            );
          }, 200);
        });
        return;
      }
      throw new Error(res?.d?.Msg);
    } catch (e) {
      InteractionManager.runAfterInteractions(() => {
        dispatch(setErrorModal({show: true, message: e?.message}));
      });
    } finally {
      setApproveRejectLoading(false);
    }
  };

  const getDealerDetails = [
    {label: 'Request ID:', value: data?.ReqId ?? '--'},
    {label: 'Dealer Name:', value: data?.CustomerDesc ?? '--'},
    {label: 'Dealer Code:', value: data?.Customer ?? '--'},
    {
      label: 'Requested Date:',
      value: moment(data?.Createon).format('DD/MM/YYYY') ?? '--',
    },
    {label: 'Time:', value: data?.Createtime ?? '--'},
    {label: 'Dealer Quota:', value: 'View Quota', isLink: true},
  ];

  const getOrderDetails = [
    {
      label: 'Order Type:',
      value:
        data?.PaymentMode === '01'
          ? 'Cash'
          : data?.PaymentMode === '02'
          ? 'Credit'
          : 'DCF',
    },
    {
      label: 'Product:',
      value: data?.ProductDesc ?? '--',

      ...(isHighlighted('Product')
        ? {isHighlighted: true, color: COLORS.rejected}
        : {}),
    },
    {
      label: 'Quantity (Bag):',
      value: data?.Quantity ? cleanNumber(data?.Quantity) : '--',
      ...(isHighlighted('Quantity')
        ? {isHighlighted: true, color: COLORS.rejected}
        : {}),
    },
    {
      label: 'Price (Bag):',
      value: formatCurrency(data?.NewPrice ? data?.NewPrice : data?.Price),
    },
    {
      label: 'Location:',
      value: data?.Location === '02' ? 'Warehouse' : 'Plant',
    },
    data?.StoreDesc && {
      label: 'Store:',
      value: data?.Location == '01' ? 'Plant' : data?.StoreDesc,
      ...(isHighlighted('Store')
        ? {isHighlighted: true, color: COLORS.rejected}
        : {}),
    },
    {
      label: 'Delivery Type:',
      value: data?.Deliverytype ?? '--',
    },

    data?.PayTerm && {
      label: 'Payment Term:',
      value: data?.PayTermDesc ?? '--',
      ...(isHighlighted('PayTerm')
        ? {isHighlighted: true, color: COLORS.rejected}
        : {}),
    },
    {
      label: 'Grand Total:',
      value: formatCurrency(data?.NewPrice ? data?.NewPrice : data?.Price),
      isBold: true,
    },
  ]?.filter(Boolean);
  const toggleAccordion = () => {
    setIsOrderExpanded(prev => !prev);
  };

  const handleNavigate = () => {
    navigate.navigate('QuotaSummaryList', {productType: data?.Product});
  };

  return {
    states: {
      data,
      isOrderExpanded,
      getDealerDetails,
      getOrderDetails,
      loading,
      remarksLoading,
      approveRejectLoading,
      showModal,
      message,
      confirmationModal,
    },
    functions: {
      toggleAccordion,
      onChangeText,
      onCloseModal,
      handleNavigate,
      handleConfirmation,
      onPressYes,
      onPressEdit,
    },
  };
};
export default useRequestForApprovalViewModel;
