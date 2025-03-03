import {useSelector} from 'react-redux';
import {icons} from '../assets';
import {Linking} from 'react-native';

const useHomeViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const menus = [
    {
      engName: 'Pending Orders',
      urduNmae: 'مزید اختیارات',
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
    },
    functions: {
      onPressMenu,
      onPressDrawerIcon,
      onPressNotification,
    },
  };
};
export default useHomeViewModel;
