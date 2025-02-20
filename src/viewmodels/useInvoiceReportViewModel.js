import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';

const useInvoiceReportViewModel = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(true);

  const getInvoiceData = async () => {
    let apiData = {
      'sap-client': '500',
      $filter: `DEALER eq '1007983'`,
      $format: 'json',
    };

    try {
      setLoading(true);
      const res = await get(endpoints.invoice.getInvoice, apiData);
      if (res?.d?.results?.length > 0){
        setData(res?.d?.results);
      } else {
        console.log('No data found');
      }
    } catch (e) {
      console.error('API Error:', e);
    } finally {
      setLoading(false);
    }

  };

  const getF1Details = item => [
    {label: 'Invoice Number:', value: item.INVNO ?? 'N/A'},
    {label: 'Date:', value: item.BILLDATE ?? 'N/A'},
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

  return {
    states: {
      data,
      loading,
    },
    functions: {
      getF1Details,
      toggleAccordion,
    },
  };
};

export default useInvoiceReportViewModel;
