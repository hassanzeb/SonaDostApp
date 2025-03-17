import {useSelector} from 'react-redux';
import {icons} from '../assets';
import {Linking} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import endpoints from '../api/endpoints';
import {get} from '../api';
import {CLIENT} from '../../config';
import {COLORS} from '../theme/colors';

const useHomeViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const getNotificationDetails = async () => {
    let apiData = {
      'sap-client': CLIENT,
      $filter: `CUSTCODE eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.notification.getNotif, apiData);
      if (res?.d?.results?.length > 0) {
        let totalNotifications = 0;
        res?.d?.results?.forEach(element => {
          totalNotifications =
            totalNotifications + parseFloat(element?.NOTIFCOUNT);
        });
        setNotificationCount(totalNotifications);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getNotificationDetails();
    }, []),
  );

  const ccdMenu = [
    {
      name: 'Cash',
      value: '500,000',
      icon: icons.cashCard,
      colors: COLORS.cashCardColorGradient,
    },
    {
      name: 'Credit',
      icon: icons.creditCard,
      value: '253,000',
      colors: COLORS.creditCardColorGradient,
    },
    {
      name: 'DCF',
      icon: icons.dcfCard,
      value: '800,000',
      colors: COLORS.dcfCardColorGradient,
    },
  ];
  const menus = [
    {
      engName: 'Pending Orders',
      urduNmae: 'مزید اختیارات',
      icon: icons.pendingOrders,
      to: 'TopUpRequest',
    },
    {
      engName: 'Account Balance',
      urduNmae: 'اکاؤنٹ بیلنس',
      icon: icons.ab,
      to: 'AccountBalance',
    },
    {
      engName: 'Dealer Transfer Price',
      urduNmae: 'ڈیلر کی منتقلی کی قیمت',
      icon: icons.dpt,
      to: 'Dtp',
    },
    {
      engName: 'Product Price List',
      urduNmae: 'مصنوعات کی قیمت',
      icon: icons.ppl,
      url: `https://ffcportal.ffc.com.pk:8881/opendocumentnew/ZPList.jsp?SDIST=${user?.SDIST}`,
    },
    {
      engName: 'Notifications',
      urduNmae: 'اطلاعات',
      icon: icons.notification,
      to: 'Notifications',
      isNotification: true,
    },
    {
      engName: 'More Options',
      urduNmae: 'مزید اختیارات',
      icon: icons.moreOptions,
      to: 'MoreOptions',
    },
  ];

  const onPressNotification = () => navigation.navigate('Notifications');

  const onPressDrawerIcon = () => navigation.openDrawer();

  const onPressMenu = async (route, isUrl, params) => {
    if (isUrl) {
      await Linking.openURL(isUrl);
      return;
    }
    navigation.navigate(route, {status: params});
  };
  return {
    states: {
      menus,
      loading,
      notificationCount,
      ccdMenu,
    },
    functions: {
      onPressMenu,
      onPressDrawerIcon,
      onPressNotification,
    },
  };
};
export default useHomeViewModel;
