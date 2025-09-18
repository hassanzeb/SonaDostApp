import {useNavigation} from '@react-navigation/native';
import {useEffect, useState} from 'react';
import moment from 'moment';
import {get} from '../api';
import endpoints from '../api/endpoints';
import {useSelector} from 'react-redux';
import {CLIENT} from '../../config';

const useDashboardViewModel = () => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(true);
  const [values, setValues] = useState({});
  const getDashboardData = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `CUSTCODE eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.dashboard.getStats, apiData);
      if (res?.d?.results) {
        setValues(res?.d?.results);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashboardData();
  }, []);
  const navigation = useNavigation();
  const data = [
    {
      count: values[0]?.KPIVAL,
      label: values[0]?.KPIDESC,
      to: 'PendingOrders',
      showUnit: true,
    },

    {
      count: values[2]?.KPIVAL,
      label: values[2]?.KPIDESC,
      to: 'OrderLast30Days',
      description: 'Total Orders Last 30 days',
    },

    {
      count: values[3]?.KPIVAL,
      label: values[3]?.KPIDESC,
      to: 'OrderLast60Days',
      description: 'Total Orders Last 60 days',
    },
    {
      count: values[4]?.KPIVAL,
      showUnit: true,
      to: 'SalesProifle',
      label: values[4]?.KPIDESC,
      description: 'Products Sales 2025',
    },
    {
      count: values[5]?.KPIVAL,
      showUnit: true,
      label: values[5]?.KPIDESC,
      to: 'SalesPreviousYear',
      description: `Products Sales ${moment().year() - 1}`,
    },
    {
      count: values[6]?.KPIVAL,
      showUnit: true,
      to: 'SalesCurrentMonth',
      label: values[6]?.KPIDESC,
      description: 'Last 30 days',
    },
    {
      count: values[7]?.KPIVAL,
      label: values[7]?.KPIDESC,
      description: 'Ratios',
      to: 'CashCreditRatios',
    },
  ];

  const onPressMenu = (route, routeData) =>
    navigation.navigate(route, {data: routeData});

  return {
    states: {
      data,
      loading,
    },
    functions: {
      onPressMenu,
    },
  };
};
export default useDashboardViewModel;
