import {useDispatch, useSelector} from 'react-redux';
import {icons} from '../assets';
import {Linking} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';
import {useCallback, useState} from 'react';
import endpoints from '../api/endpoints';
import {get} from '../api';
import {CLIENT} from '../../config';
import {COLORS} from '../theme/colors';
import {fetchPermissions, removeCurrencyPrefix} from '../utils';
import {setBalances, setErrorModal} from '../redux/generalSlice';
import {setUser} from '../redux/authSlice';
import {store} from '../redux';

const useHomeViewModel = ({navigation}) => {
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);
  const {allowNavigation} = useSelector(state => state.general);
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState({
    CASH: 0,
    CREDIT: 0,
    DCF: 0,
  });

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

  const fetchSalesOfficer = async () => {
    try {
      let apiData = {
        'sap-client': CLIENT,
        $format: 'json',
        $filter: `DIST eq '${user?.SDIST}'`,
      };
      const res = await get(endpoints.account.getSaleOfficerEmail, apiData);
      if (res?.d) {
        const currentUser = store.getState().auth.user;
        if (currentUser) {
          dispatch(
            setUser({
              ...currentUser,
              SALE_OFFICER_EMAIL: res?.d?.results[0]?.EMAIL,
            }),
          );
        }
      }
    } catch (e) {
      console.log('Error', e);
    }
  };
  useFocusEffect(
    useCallback(() => {
      getNotificationDetails();
      getBalances();
      fetchPermissions(dispatch);
      fetchSalesOfficer();
    }, []),
  );

  const getBalances = async () => {
    let apiData = {
      $filter: `Dealer eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      const res = await get(endpoints.account.balances, apiData);
      if (res?.d?.results?.length > 0) {
        let amount = res?.d?.results[0];
        setBalance({
          CASH: amount?.CASH ? removeCurrencyPrefix(amount?.CASH) : '0',
          CREDIT: amount?.CREDIT ? removeCurrencyPrefix(amount?.CREDIT) : '0',
          DCF: amount?.DCF ? removeCurrencyPrefix(amount?.DCF) : '0',
        });
        dispatch(
          setBalances({
            CASH: amount?.CASH ? removeCurrencyPrefix(amount?.CASH) : '0',
            CREDIT: amount?.CREDIT ? removeCurrencyPrefix(amount?.CREDIT) : '0',
            DCF: amount?.DCF ? removeCurrencyPrefix(amount?.DCF) : '0',
          }),
        );
      }
    } catch (e) {
      console.log('Error', e);
    }
  };
  const onPressIconButton = route => {
    if (route == 'CreateSaleOrder') {
      if (allowNavigation?.SoReq?.toLowerCase() == 'x') {
        dispatch(
          setErrorModal({
            show: true,
            message: 'Sale order request is currently blocked by FFC',
          }),
        );
        return;
      }
    }
    navigation.navigate(route);
  };

  const ccdMenu = [
    {
      name: 'Cash',
      value: balance?.CASH ?? '0',
      urduText: 'نقد بیلنس',
      icon: icons.cashCard,
      colors: COLORS.cashCardColorGradient,
    },
    {
      name: 'Credit ',
      icon: icons.creditCard,
      urduText: 'بی جی بیلنس',
      value: balance?.CREDIT ?? '0',
      colors: COLORS.creditCardColorGradient,
    },
    {
      name: 'DCF',
      icon: icons.dcfCard,
      urduText: 'ڈی سی ایف بیلنس',
      value: balance?.DCF ?? '0',
      colors: COLORS.dcfCardColorGradient,
    },
  ];
  const menus = [
    {
      engName: 'Pending Orders',
      urduNmae: 'زیر التواء آرڈرز',
      icon: icons.pendingOrders,
      to: 'PendingOrders',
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
      engName: 'Order Request Journey',
      urduNmae: 'آرڈر درخواست کا سفر',
      isNew: true,
      icon: icons.requestManagement,
      to: 'RequestHistory',
    },
    {
      engName: 'More Options',
      urduNmae: 'مزید اختیارات',
      icon: icons.moreOptions,
      to: 'MoreOptions',
    },
  ];

  const onPressMenu = async (route, isUrl, params) => {
    if (isUrl) {
      await Linking.openURL(isUrl);
      return;
    }
    navigation.navigate(route, {status: params});
  };

  const onPressCardMenu = () => {
    navigation.navigate('AccountBalance');
  };
  return {
    states: {
      menus,
      loading,
      notificationCount,
      ccdMenu,
      allowNavigation,
    },
    functions: {
      onPressMenu,
      onPressCardMenu,
      onPressIconButton,
    },
  };
};
export default useHomeViewModel;
