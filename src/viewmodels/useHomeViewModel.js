import {icons} from '../assets';

const useHomeViewModel = () => {
  const menus = [
    {
      engName: 'Pending Orders',
      urduNmae: 'مزید اختیارات',
      icon: icons.pendingOrders,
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
    },
    {
      engName: 'More Options',
      urduNmae: 'مزید اختیارات',
      icon: icons.moreOptions,
    },
  ];

  return {
    states: {
      data: {
        menus,
      },
    },
  };
};
export default useHomeViewModel;
