import {icons} from '../assets';

const useHomeViewModel = ({navigation}) => {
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

  const onPressMenu = route => navigation.navigate(route);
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
