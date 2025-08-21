import {useCallback, useEffect, useState} from 'react';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {setErrorModal} from '../redux/generalSlice';
import {useFocusEffect} from '@react-navigation/native';
import {CLIENT} from '../../config';
import {cleanNumber} from '../utils';
import {useDispatch, useSelector} from 'react-redux';
import {InteractionManager} from 'react-native';

const useUpdateRequestOrderViewModel = ({navigation, route}) => {
  const {user} = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const {data} = route?.params || {};
  const [loading, setLoading] = useState(false);
  const [psLoading, setPsLoading] = useState(false);
  const [requestData, setRequestData] = useState({});
  const [products, setProducts] = useState([]);
  const [issuingStores, setIssuingStores] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [successModal, setShowSuccessModal] = useState(false);
  const [message, setMessage] = useState('');
  const [previousSavedValues, setPreviosSavedValues] = useState({});
  const [paymentTerms, setPaymentTerms] = useState([]);

  useEffect(() => {
    if (data?.Quantity) {
      data.Quantity = cleanNumber(data?.Quantity);
    }
    if (data?.PaymentMode === '02') {
      fetchPaymentTerms();
    }
    setRequestData(data);
    let previousData = {
      Quantity: cleanNumber(data?.Quantity),
      Product: data?.Product,
      Store: data?.Store,
      PayTerm: data?.PayTerm,
    };

    setPreviosSavedValues(previousData);
  }, [route]);

  const fetchProducts = async () => {
    try {
      const res = await get(endpoints.products.getList);
      if (res?.d?.results?.length > 0) {
        setProducts(
          res?.d?.results?.map(product => ({
            label: product?.Description,
            value: product?.Material,
          })),
        );
      } else {
        setProducts([]);
      }
    } catch (e) {
      console.log('Error', e);
    }
  };
  const fetchPaymentTerms = async () => {
    try {
      let apiData = {
        $format: 'json',
      };
      setPsLoading(true);
      const res = await get(endpoints.sales.getPaymentTerms, apiData);
      if (res?.d?.results?.length > 0) {
        setPaymentTerms(
          res?.d?.results?.map(res => ({
            label: res?.Description,
            value: res?.Pay_Term,
          })),
        );
      } else {
        setPaymentTerms([]);
      }
    } catch (e) {
      setPaymentTerms([]);
    } finally {
      setPsLoading(false);
    }
  };

  const onPressSave = () => {
    setShowModal(true);
  };

  const sendEmail = async (dealer, type, reqId) => {
    let apiData = {
      Dealer: dealer,
      Type: type,
      Reqid: reqId,
    };
    try {
      await post(endpoints.sales.sorEmail, apiData);
    } catch (e) {
      console.log('Error', e);
    }
  };
  const onPressNo = () => setShowModal(false);
  const fetchIssingStores = async () => {
    try {
      let apiData = {
        'sap-client': CLIENT,
        $format: 'json',
      };
      const res = await get(endpoints.account.issuingStore, apiData);
      if (res?.d?.results?.length > 0) {
        setIssuingStores(
          res?.d?.results
            ?.filter(store => store?.DIST === data?.SalesGroup)
            ?.map(store => ({label: store?.NAME, value: store?.WH})),
        );
      } else {
        setIssuingStores([]);
      }
    } catch (e) {
      console.log('Error', e);
    }
  };

  useFocusEffect(
    useCallback(() => {
      setPsLoading(true);
      Promise.all([fetchProducts(), fetchIssingStores()]).finally(() => {
        setPsLoading(false);
      });
    }, []),
  );

  const onPressYes = async () => {
    setShowModal(false);
    try {
      let qty = parseFloat(requestData?.Quantity);
      if (!qty > 0) {
        throw new Error('Quantity cannot be less than 1');
      }
      if (requestData?.Location == '02' && !requestData?.Store) {
        throw new Error('Store is required');
      }
      let changeString = Object.keys(previousSavedValues)
        .filter(
          key =>
            requestData[key]?.toString() !==
            previousSavedValues[key]?.toString(),
        )
        .join('-');
      let apiData = {
        ReqId: requestData?.ReqId,
        Product: requestData?.Product,
        Customer: requestData?.Customer,
        Deliverytype: requestData?.Deliverytype,
        PaymentMode: requestData?.PaymentMode,
        SalesOfficer: user?.PNO,
        Location: requestData?.Location,
        Quantity: requestData?.Quantity?.toString(),
        Status: requestData?.Status,
      };
      if (requestData?.Location == '02') {
        apiData.Store = requestData?.Store;
      }
      if (requestData?.Remarks) {
        apiData.Remarks = requestData?.Remarks;
      }
      if (requestData?.PayTerm) {
        apiData.PayTerm = requestData?.PayTerm;
      }
      if (requestData.ChangedObjects) {
        apiData.ChangedObjects = requestData?.ChangedObjects;
      }
      if (changeString !== '') {
        apiData.ChangedObjects = requestData?.ChangedObjects
          ? requestData?.ChangedObjects + '-' + changeString
          : changeString;
      }
      InteractionManager.runAfterInteractions(() => {
        setLoading(true);
      });
      const res = await post(endpoints.sales.createOrderRequest, apiData);
      if (res?.d?.Msg === 'Sales Order Request Updated Successfully') {
        InteractionManager.runAfterInteractions(() => {
          setTimeout(() => {
            setMessage(res?.d?.Msg);
            setShowSuccessModal(true);
            sendEmail(requestData?.Customer, 'U', requestData?.ReqId);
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
      setLoading(false);
    }
  };

  const onChangeText = text => setRequestData({...requestData, Quantity: text});
  const onSelectValue = (label, selectedObject) => {
    let temp = {...requestData};
    if (label === 'product') {
      temp.ProductDesc = selectedObject?.label;
      temp.Product = selectedObject?.value;
    }
    if (label === 'store') {
      temp.Store = selectedObject?.value;
      temp.StoreDesc = selectedObject?.label;
    }
    if (label === 'store') {
      temp.Store = selectedObject?.value;
      temp.StoreDesc = selectedObject?.label;
    }
    if (label === 'paymentMode') {
      temp.PayTerm = selectedObject?.value;
      temp.PayTermDesc = selectedObject?.label;
    }
    setRequestData(temp);
  };

  const onCloseModal = () => {
    setShowSuccessModal(false);
    navigation.goBack();
  };

  return {
    states: {
      loading,
      requestData,
      psLoading,
      products,
      issuingStores,
      showModal,
      successModal,
      message,
      paymentTerms,
    },
    functions: {
      onPressYes,
      onSelectValue,
      onChangeText,
      onPressSave,
      onCloseModal,
      onPressNo,
    },
  };
};
export default useUpdateRequestOrderViewModel;
