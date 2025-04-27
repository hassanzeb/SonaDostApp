import {useCallback, useState} from 'react';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import moment from 'moment';
import {Linking} from 'react-native';
import {CLIENT} from '../../config';

const useOrderReportViewMdodel = () => {
  const navigation = useNavigation();
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const getSalesOrders = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `DEALER eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.order.getSaleOrderReport, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  const onPressViewSaleOrderReport = () =>
    Linking.openURL(
      `https://ffcportal.ffc.com.pk:8881/opendocumentnew/ordersreport.jsp?dealer=${user?.CUSTCODE}41c19b9a34371b8d`,
    );

  useFocusEffect(
    useCallback(() => {
      getSalesOrders();
    }, []),
  );

  const getF1Details = item => [
    {label: 'Order Number:', value: item?.ORDERNO ?? '--'},
    {
      label: 'Date:',
      value: item.CDATE
        ? moment(item?.CDATE, 'DDMMYYYY').format('DD-MM-YYYY')
        : '--',
    },
    {label: 'Product:', value: item?.PROD ?? '--'},
    {label: 'Quantity:', value: item?.QTY ?? '--'},
    {label: 'Plant - Warehouse::', value: item?.NAME ?? '--'},
  ];
  const toggleAccordion = (index, isClose) => {
    // let temp = [...data];
    // if (isClose) {
    //   temp[index].isOpen = false;
    // } else {
    //   temp[index].isOpen = false;
    // }
    // setData(temp);
  };

  const onPressView = orderNo => {
    navigation.navigate('Pdf', {orderNo});
  };
  return {
    states: {
      data,
      loading,
    },
    functions: {
      getF1Details,
      toggleAccordion,
      onPressViewSaleOrderReport,
      onPressView,
    },
  };
};

export default useOrderReportViewMdodel;
