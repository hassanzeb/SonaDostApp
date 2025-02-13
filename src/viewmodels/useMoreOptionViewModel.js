import {useNavigation} from '@react-navigation/native';
import {icons} from '../assets';

const useMoreOptionViewModel = () => {
  const navigation = useNavigation();
  const options = [
    {
      engName: 'Sales Order Report',
      urduName: 'سیلز آرڈر کی رپورٹ',
      icon: icons.salesOrderReort,
      to: 'OrderReport',
    },
    {
      engName: 'Order & Inv Report',
      to: 'InvoiceReport',
      urduName: 'آرڈر اور انوائس رپورٹ',
      icon: icons.orderReport,
    },
    {
      engName: 'Sales Profile',
      urduName: 'سیلز  پروفائل',
      icon: icons.salesProfile,
      to: 'SalesProifle',
    },
    {
      engName: 'Contact Officers',
      urduName: 'افسران سے رابطہ',
      icon: icons.contactOfficer,
      to: 'ContactOfficers',
    },
    {
      engName: 'FFC Fertilizers',
      urduName: 'ایف ایف سی کھاد',
      icon: icons.ffcFertilizer,
    },
    {
      engName: 'User Guide',
      urduName: 'یوزر  گائیڈ',
      icon: icons.userGuide,
    },
  ];

  const onPressMenu = route => navigation.navigate(route);

  return {
    states: {
      options,
    },
    functions: {
      onPressMenu,
    },
  };
};

export default useMoreOptionViewModel;
