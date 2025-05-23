import {useCallback, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import moment from 'moment';
import { CLIENT } from '../../config';

const useInvoiceNotificationViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const scrollViewRef = useRef(null);

  const getInvoice = async () => {
    let apiData = {
  'sap-client':CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.invoice.invoiceNotif, apiData);
      if (res?.d?.results?.length > 0) {
        let _res = res?.d?.results?.map(item => ({
          ...item,
          BILLDATE: item?.BILLDATE
            ? moment(item?.BILLDATE, 'DDMMYYYY').format('DD-MM-YYYY')
            : '--',
        }));
        setData(_res);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getInvoice();
    }, []),
  );
  const getInvoiceDetails = item => [
    {label: 'Invoice Number:', value: item?.INVNO},
    {label: 'Created Date:', value: item?.BILLDATE},
    {label: 'Quantity:', value: item?.QTY},
    {label: 'Location:', value: item?.WAREH},
    {label: 'Issued Date:', value: item?.BILLDATE},
    {label: 'Read:', value: item?.READDATE, isBold: true},
  ];
  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    if (isClose) {
      temp[index].isOpen = false;
    } else {
      temp[index].isOpen = !temp[index].isOpen;
    }
    setData(temp);
  };
  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToOffset({offset: 0, animated: true});
    }
  };
  return {
    states: {
      data,
      loading,
      scrollViewRef,
    },
    functions: {
      getInvoiceDetails,
      toggleAccordion,
      scrollToTop,
    },
  };
};

export default useInvoiceNotificationViewModel;
