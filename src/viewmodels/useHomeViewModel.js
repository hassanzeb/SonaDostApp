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
      engName: 'Sales Order Request',
      urduNmae: 'سیلز آرڈر کی درخواست',
      icon: icons.pendingOrders,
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
    },
    {
      engName: 'More Options',
      urduNmae: 'مزید اختیارات',
      icon: icons.moreOptions,
      to: 'MoreOptions',
    },
  ];

  const onPressDrawerIcon = () => navigation.openDrawer();

  const onPressMenu = async (route, isUrl) => {
    console.log(route, isUrl);
    if (isUrl) {
      await Linking.openURL(isUrl);
      return;
    }
    navigation.navigate(route);
  };
  return {
    states: {
      menus,
    },
    functions: {
      onPressMenu,
      onPressDrawerIcon,
    },
  };
};
export default useHomeViewModel;
