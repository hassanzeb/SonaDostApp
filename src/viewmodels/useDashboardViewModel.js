import {useNavigation} from '@react-navigation/native';
import {useEffect, useState} from 'react';
import {fonts} from '../assets/fonts';
import {COLORS} from '../theme/colors';
import {vh, vw} from '../theme/dimenstion';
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
    let saleApiData = {
      'sap-client': CLIENT,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await Promise.all([
        get(endpoints.dashboard.getStats, apiData),
        get(endpoints.sales.profile(user?.CUSTCODE), saleApiData),
        get(endpoints.sales.previousYear(user?.CUSTCODE), saleApiData),
      ]);
      if (res[0]?.d?.results) {
        setValues(res[0]?.d?.results);
        const currentYear = transformData(res[1]?.d);
        const previousYear = transformData(res[2]?.d);
        const chartData = currentYear.flatMap((item, index) => {
          const saleValue = parseFloat(item.yearSales) || 0;
          const prevYearValue = parseFloat(previousYear[index].yearSales);

          const name = item?.name || '';
          return [
            {
              value: saleValue,
              label: name,
              spacing: 2,
              labelWidth: vw * 12,
              labelTextStyle: {
                fontFamily: fonts.DMSans.bold,
                color: COLORS.black,
                fontSize: vh * 1.3,
                allowFontScalling: false,
              },
              frontColor: COLORS.barCharColor1,
            },
            {
              value: prevYearValue,
              frontColor: COLORS.barChartColor2,
            },
          ];
        });
        setBarData(chartData);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

  const transformData = data => {
    const transformedArray = [];

    Object.keys(data).forEach(key => {
      if (key !== 'DEALER' && !key.includes('__metadata')) {
        const match = key.match(/^([A-Z]+)YSALE$/);
        if (match) {
          const name = match[1];
          let item = transformedArray.find(_item => _item.name === name);
          if (!item) {
            item = {
              name,
              yearSales: '0.000',
            };
            transformedArray.push(item);
          }

          item.yearSales = data[key];
        }
      }
    });

    return transformedArray;
  };

  useEffect(() => {
    getDashboardData();
  }, []);
  const navigation = useNavigation();
  const data = [
    {
      count: values[0]?.KPIVAL,
      label: 'Pending Orders',
      to: 'PendingOrders',
      showUnit: true,
    },
    {
      count: values[1]?.KPIVAL,
      label: 'Balance Available',
      to: 'AccountBalance',
      description: 'For Order Creation (PKR)',
    },
    {
      count: values[2]?.KPIVAL,
      label: 'Order Generated',
      to: 'OrderLast30Days',
      description: 'Total Orders Last 30 days',
    },

    {
      count: values[3]?.KPIVAL,
      label: 'Order Generated',
      to: 'OrderLast60Days',
      description: 'Total Orders Last 60 days',
    },
    {
      count: values[6]?.KPIVAL,
      showUnit: true,
      to: 'SalesCurrentMonth',
      label: `Sales ${moment().format('MMMM YYYY')}`,
      description: 'Last 30 days',
    },
    {
      count: values[7]?.KPIVAL,
      label: 'Cash Vs. Credit',
      description: 'Ratios',
      to: 'CashCreditRatios',
    },
  ];
  const [barData, setBarData] = useState([]);

  const onPressMenu = (route, routeData) =>
    navigation.navigate(route, {data: routeData});

  return {
    states: {
      data,
      barData,
      loading,
    },
    functions: {
      onPressMenu,
    },
  };
};
export default useDashboardViewModel;
