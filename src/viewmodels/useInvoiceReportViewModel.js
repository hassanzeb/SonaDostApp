import {useCallback, useRef, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';
import {Linking} from 'react-native';
import {useSelector} from 'react-redux';
import moment from 'moment';
import {CLIENT} from '../../config';

const useInvoiceReportViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);
  const scrollViewRef = useRef(null);

  const getInvoiceData = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };

    try {
      setLoading(true);
      const res = await get(endpoints.invoice.getInvoice, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
      }
    } catch (e) {
      console.error('API Error:', e);
    } finally {
      setLoading(false);
    }
  };

  const onPressViewInvoiceReport = () =>
    Linking.openURL(
      `https://ffcportal.ffc.com.pk:8881/opendocumentnew/invoicereport.jsp?dealer=${user?.CUSTCODE}41c19b9a34371b8d`,
    );

  const getF1Details = item => [
    {label: 'Invoice Number:', value: item.INVNO ?? 'N/A'},
    {
      label: 'Date:',
      value: item.BILLDATE
        ? moment(item?.BILLDATE, 'DDMMYYYY').format('DD-MM-YYYY')
        : 'N/A',
    },
    {label: 'Product:', value: item.PROD ?? 'N/A'},
    {label: 'Quantity:', value: item.QTY ?? 'N/A'},
    {label: 'Plant/ Port/ Warehouse:', value: item.NAME ?? 'N/A'},
  ];

  const toggleAccordion = (index, isClose) => {
    let temp = [...data];
    temp[index].isOpen = isClose ? false : !temp[index].isOpen;
    setData(temp);
  };

  useFocusEffect(
    useCallback(() => {
      getInvoiceData();
    }, []),
  );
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
      scrollViewRef,
    },
    functions: {
      getF1Details,
      toggleAccordion,
      onPressViewInvoiceReport,
      scrollToTop,
      scrollToEnd,
    },
  };
};

export default useInvoiceReportViewModel;
