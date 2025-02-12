const useHelpDeskViewModel = ({navigation}) => {
  const data = [
    {
      id: 1,
      title: 'Pending Orders',
      titleUrdu: 'زیر التواء آرڈرز',
      to: 'PendingOrderInfo',
    },
    {
      id: 2,
      title: 'Dealer Account Balance',
      titleUrdu: 'ڈیلر کے لئے قیمت',
      to: 'AccountBalanceInfo',
    },
    {
      id: 3,
      title: 'Dealer Transfer Price',
      titleUrdu: 'ڈیلر ٹرانسفر پرائس',
      to: 'DealerTransferPriceInfo',
    },
    {
      id: 4,
      title: 'Product Price List',
      titleUrdu: 'مصنوعات کی قیمتوں کی فہرست',
      to: 'ProductPriceListInfo',
    },
    {
      id: 5,
      title: 'Sales Profile',
      titleUrdu: 'سیلز پروفائل',
      to: 'DealerSalesPriceInfo',
    },
    {
      id: 6,
      title: 'Sales Order Report',
      titleUrdu: 'سیل آرڈر رپورٹ',
      to: 'SalesOrderReportInfo',
    },
    {
      id: 7,
      title: 'Invoice Report',
      titleUrdu: 'انوائس رپورٹ',
      to: 'InvoiceReportInfo',
    },
    {
      id: 8,
      title: 'FFC Fertlizers',
      to: 'FfcFertilizerInfo',
      titleUrdu: 'ایف ایف سی کی کھادیں',
    },
  ];

  const onPressHelpIcon = route => navigation.navigate(route);

  return {
    states: {
      data,
    },
    functions: {
      onPressHelpIcon,
    },
  };
};

export default useHelpDeskViewModel;
