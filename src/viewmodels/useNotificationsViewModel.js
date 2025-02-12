const useNotificationsViewModel = ({navigation}) => {
  const data = [
    {
      id: 1,
      notifNo: 4,
      title: 'Orders Information',
      titleUrdu: 'آرڈر کی معلومات',
      to: 'NewOrders',
    },
    {
      id: 2,
      notifNo: 4,
      title: 'Invoice Information',
      titleUrdu: 'انوائس کی معلومات',
      to: 'InvoiceNotification',
    },
    {
      id: 3,
      notifNo: 0,
      title: 'Orders Cancellation',
      titleUrdu: 'منسوخی کے احکامات',
      to: 'CancelledOrder',
    },
    {
      id: 4,
      notifNo: 4,
      title: 'Invoice Cancellation',
      titleUrdu: 'رسید کی منسوخی',
      to: 'InvoiceCancellation',
    },
    {
      id: 5,
      notifNo: 4,
      title: 'FI Receipts',
      titleUrdu: 'ایف آئی  رسیدیں',
      to: 'FiNotification',
    },
    {
      id: 6,
      notifNo: 0,
      to: 'FICancellations',
      title: 'FI Cancellations',
      titleUrdu: 'ایف آئی منسوخیاں   ',
    },
    {
      id: 7,
      notifNo: 0,
      title: 'Others',
      titleUrdu: 'دوسرے',
      to: 'OtherNotifications',
    },
  ];
  const onPressMenu = route => navigation.navigate(route);
  return {
    states: {
      data,
    },
    functions: {
      onPressMenu,
    },
  };
};

export default useNotificationsViewModel;
