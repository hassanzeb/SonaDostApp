/* eslint-disable react-hooks/exhaustive-deps */
import {useCallback, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import {setErrorModal} from '../redux/generalSlice';

const useRequestAuthorityLetterView = () => {
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [orders, setOrders] = useState(false);
  const [selectedOrder, setSeleectedOrder] = useState(null);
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

  const createRequest = async () => {
    try {
      if (!selectedOrder) {
        throw new Error('Pleae Select Sale Order');
      }
      if (!details?.quantity) {
        throw new Error('Please Enter Quantity to be uplifted');
      }
      if (!details?.name) {
        throw new Error("Please Enter Authorized Person's Name");
      }
      if (!details?.cnic) {
        throw new Error("Please Enter Authorized Person's CNIC");
      }
      if (!details?.vehicle) {
        throw new Error('Please Enter Vehicle Number');
      }
      let apiData = {
        SalesDocument: selectedOrder?.SalesDocument,
        UpliftQty: details?.quantity,
        PersonName: details?.name,
        PersonCnic: details?.cnic,
        Vehicleno: details?.vehicle,
        Product: selectedOrder?.Product,
        Customer: user?.CUSTCODE,
      };
      const res = await post(
        endpoints.authority.createAuthorityLetter,
        apiData,
      );
      console.log('RESs', res);
    } catch (e) {
      dispatch(setErrorModal({show: true, message: e?.message}));
    }
  };

  const onChange = (key, value) => setDetails({...details, [key]: value});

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
        value: moment(selectedOrder?.SOCreatedon).format('DD/MM/YYYY') ?? '--',
      },
      {
        label: 'Open Quantity:',
        value: 'Test',
      },
      {
        label: 'Product Name:',
        value: 'Test',
      },
      {
        label: 'Warehouse Name:',
        value: 'Test',
      },
    ];
  }, [selectedOrder]);

  return {
    states: {
      orderDetails,
      selectedOrder,
      loading,
      orders,
      details,
    },
    functions: {
      setSeleectedOrder,
      onChange,
      createRequest,
    },
  };
};
export default useRequestAuthorityLetterView;
