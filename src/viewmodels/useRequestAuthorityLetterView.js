/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import {setErrorModal} from '../redux/generalSlice';
import Clipboard from '@react-native-clipboard/clipboard';
import {cleanNumber, showToast} from '../utils';
import {InteractionManager} from 'react-native';

const useRequestAuthorityLetterView = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState(false);
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [selectedOrder, setSeleectedOrder] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [authorityId, setAuthorityId] = useState(null);
  const [details, setDetails] = useState({});

  const loadOrders = async () => {
    try {
      let apiData = {
        $filter: `Customer eq '${user?.CUSTCODE}'`,
        $format: 'json',
      };
      setLoading(true);
      const res = await get(endpoints.sales.openOrders, apiData);
      if (res?.d?.results?.length > 0) {
        setOrders(res?.d?.results);
      } else {
        setOrders([]);
      }
    } catch (e) {
      console.log('Er', e);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    Clipboard.setString(authorityId);
    showToast({type: 'success', message: 'Authority Id copied to clipboard'});
  };

  const onPressSubmit = () => setShowConfirmationModal(true);

  const onPressNo = () => setShowConfirmationModal(false);

  const createRequest = async () => {
    setShowConfirmationModal(false);
    try {
      if (!selectedOrder) {
        throw new Error('Pleae Select Sale Order');
      }
      if (!details?.quantity) {
        throw new Error('Please Enter Quantity to be uplifted');
      }
      if (parseFloat(details?.quantity) <= 0) {
        throw new Error('Quantity to be uplifted must be greater than 0');
      }
      if (parseFloat(details?.quantity) > parseFloat(selectedOrder?.OpenQty)) {
        throw new Error(
          'Quantity to be uplifted cannot be greater than Open Quantity',
        );
      }
      if (!details?.name) {
        throw new Error("Please Enter Authorized Person's Name");
      }
      if (!details?.phone) {
        throw new Error("Please Enter Authorized Person's Phone Number");
      }
      const phoneRegex = /^(\+92|92|0)3[0-9]{9}$/;
      if (!phoneRegex.test(details?.phone)) {
        throw new Error(
          'Please enter a valid Pakistani mobile number (e.g. 0323xxxxxxx , 92323xxxxxxx or  +92323xxxxxxx).',
        );
      }
      if (!details?.cnic) {
        throw new Error("Please Enter Authorized Person's CNIC");
      }
      if (details?.cnic?.length !== 15) {
        throw new Error('Please Enter a valid CNIC (13 digits)');
      }

      let apiData = {
        SalesDocument: selectedOrder?.SalesDocument,
        RefItem: selectedOrder?.Item,
        UpliftQty: details?.quantity?.toString(),
        PersonName: details?.name?.trim(),
        PersonCnic: details?.cnic,
        Product: selectedOrder?.Material,
        Customer: user?.CUSTCODE,
        // MobileNumber: details?.phone?.trim(),
        Vehicleno: '--',
      };

      if (details?.vehicle) {
        apiData.Vehicleno = details?.vehicle?.trim();
      }
      setLoading(true);
      const res = await post(
        endpoints.authority.createAuthorityLetter,
        apiData,
      );
      if (res?.d?.Msg === 'Record created successfully') {
        InteractionManager.runAfterInteractions(() => {
          setShowSuccessModal(true);
          setAuthorityId(res?.d?.AuthorityId);
        });
      } else {
        InteractionManager.runAfterInteractions(() => {
          dispatch(
            setErrorModal({
              show: true,
              message: res?.d?.Msg || 'Something went wrong',
            }),
          );
        });
      }
    } catch (e) {
      InteractionManager.runAfterInteractions(() => {
        dispatch(setErrorModal({show: true, message: e?.message}));
      });
    } finally {
      setLoading(false);
    }
  };
  const onChange = (key, value) => {
    if (key === 'quantity') {
      const num = parseInt(value, 10);
      if (!isNaN(num)) {
        setDetails({...details, [key]: num});
      } else if (value === '') {
        setDetails({...details, [key]: ''});
      }
      return;
    }
    if (key === 'cnic') {
      const digits = value.replace(/\D/g, '');
      const limited = digits.slice(0, 13);
      let formatted = limited;
      if (limited.length > 5 && limited.length <= 12) {
        formatted = `${limited.slice(0, 5)}-${limited.slice(5)}`;
      }
      if (limited.length === 13) {
        formatted = `${limited.slice(0, 5)}-${limited.slice(
          5,
          12,
        )}-${limited.slice(12)}`;
      }
      setDetails({...details, [key]: formatted});
      return;
    }
    if (key === 'name') {
      const cleaned = value.replace(
        /[^a-zA-Z\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\s]/g,
        '',
      );
      setDetails({...details, [key]: cleaned});
      return;
    }
    setDetails({...details, [key]: value});
  };

  useFocusEffect(
    useCallback(() => {
      loadOrders();
    }, []),
  );

  const orderDetails = useMemo(() => {
    return [
      {
        label: 'Sale Order:',
        value: selectedOrder?.SalesDocument ?? '--',
      },
      {
        label: 'Sale Order Date:',
        value: moment(selectedOrder?.Createdon).format('DD/MM/YYYY') ?? '--',
      },
      {
        label: 'Sale Order Quantity (Bags):',
        value: selectedOrder?.SoQty ? cleanNumber(selectedOrder?.SoQty) : '--',
      },
      {
        label: 'Open Quantity (Bags):',
        value: selectedOrder?.OpenQty
          ? cleanNumber(selectedOrder?.OpenQty)
          : '--',
      },
      {
        label: 'Product Name:',
        value: selectedOrder?.Description ?? '--',
      },
    ];
  }, [selectedOrder]);

  const onCloseModal = () => {
    setShowSuccessModal(false);
    navigation.goBack();
  };

  return {
    states: {
      orderDetails,
      selectedOrder,
      loading,
      orders,
      details,
      authorityId,
      showSuccessModal,
      showConfirmationModal,
    },
    functions: {
      setSeleectedOrder,
      onChange,
      createRequest,
      copyToClipboard,
      onCloseModal,
      onPressSubmit,
      onPressNo,
    },
  };
};
export default useRequestAuthorityLetterView;
