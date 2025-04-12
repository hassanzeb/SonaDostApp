import React, {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useFocusEffect} from '@react-navigation/native';

const useRequestForApprovalViewModel = ({route}) => {
  const item = route?.params || {};
  const [isOrderExpanded, setIsOrderExpanded] = useState(true);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  useFocusEffect(
    useCallback(() => {
      getSoRequestDetails();
    }, []),
  );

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

  const getDealerDetails = [
    {label: 'Request ID:', value: data?.ReqId ?? '--'},
    {label: 'Dealer Name:', value: data?.CustomerDesc ?? '--'},
    {label: 'Dealer Code:', value: data?.Customer ?? '--'},
    {label: 'Requested Date:', value: data?.Createon ?? '--'},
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
    {label: 'Product:', value: data?.ProductDesc ?? '--'},
    {label: 'Quantity (Bag):', value: data?.Quantity ?? '--'},
    {label: 'Price (Bag):', value: data?.Price},
    {label: 'Location:', value: data?.Location == '02' ? 'Warehouse' : 'Plant'},
    {
      label: 'Delivery Type:',
      value: data?.Store ? 'Company Carriage' : 'Own Carriage',
    },
    {
      label: 'Grand Total:',
      value: data?.Price,
      isBold: true,
    },
  ];
  const toggleAccordion = () => {
    setIsOrderExpanded(prev => !prev);
  };
  return {
    states: {
      data,
      isOrderExpanded,
      getDealerDetails,
      getOrderDetails,
      loading,
    },
    functions: {
      toggleAccordion,
    },
  };
};
export default useRequestForApprovalViewModel;
