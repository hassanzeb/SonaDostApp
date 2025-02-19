import {useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {fonts} from '../assets/fonts';
import {COLORS} from '../theme/colors';
import {vh, vw} from '../theme/dimenstion';
import moment from 'moment';

const useDashboardViewModel = () => {
  const navigation = useNavigation();
  const data = [
    {
      count: 40,
      label: 'Pending Orders',
      to: 'PendingOrders',
      showUnit: true,
    },
    {
      count: '1,442',
      label: 'Balance Available',
      to: 'AccountBalance',
      description: 'For Order Creation (PKR)',
    },
    {
      count: '4',
      label: 'Order Generated',
      to: 'OrderLast30Days',
      description: 'Total Orders Last 30 days',
    },

    {
      count: '4',
      label: 'Order Generated',
      to: 'OrderLast60Days',
      description: 'Total Orders Last 60 days',
    },
    {
      count: '85',
      showUnit: true,
      to: 'SalesCurrentMonth',
      label: `Sales ${moment().format('MMMM YYYY')}`,
      description: 'Last 30 days',
    },
    {
      count: '100:0',
      label: 'Cash Vs. Credit',
      description: 'Ratios',
    },
  ];
  const [barData, setBarData] = useState([
    {
      value: 20,
      label: 'Jan',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {
        fontFamily: fonts.DMSans.bold,
        color: COLORS.black,
        fontSize: vh * 1.3,
        allowFontScalling: false,
      },
      frontColor: COLORS.barCharColor1,
    },
    {value: 40, frontColor: COLORS.barChartColor2},
    {
      value: 10,
      label: 'Feb',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {
        fontFamily: fonts.DMSans.bold,
        color: COLORS.black,
        fontSize: vh * 1.3,
        allowFontScalling: false,
      },
      frontColor: COLORS.barCharColor1,
    },
    {value: 60, frontColor: COLORS.barChartColor2},

    {
      value: 55,
      label: 'Mar',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {
        fontFamily: fonts.DMSans.bold,
        color: COLORS.black,
        fontSize: vh * 1.3,
        allowFontScalling: false,
      },
      frontColor: COLORS.barCharColor1,
    },
    {value: 85, frontColor: COLORS.barChartColor2},

    {
      value: 20,
      label: 'Apr',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {
        fontFamily: fonts.DMSans.bold,
        color: COLORS.black,
        fontSize: vh * 1.3,
        allowFontScalling: false,
      },
      frontColor: COLORS.barCharColor1,
    },
    {value: 60, frontColor: COLORS.barChartColor2},
    {
      value: 20,
      label: 'May',
      spacing: 2,
      labelWidth: 30,
      labelTextStyle: {
        fontFamily: fonts.DMSans.bold,
        color: COLORS.black,
        fontSize: vh * 1.3,
        allowFontScalling: false,
      },
      frontColor: COLORS.barCharColor1,
    },
    {value: 60, frontColor: COLORS.barChartColor2},
  ]);

  const onPressMenu = route => navigation.navigate(route);

  return {
    states: {
      data,
      barData,
    },
    functions: {
      onPressMenu,
    },
  };
};
export default useDashboardViewModel;
