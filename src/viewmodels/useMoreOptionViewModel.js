import {icons} from '../assets';

const useMoreOptionViewModel = () => {
  const options = [
    {
      engName: 'Sales Order Report',
      urduName: 'سیلز آرڈر کی رپورٹ',
      icon: icons.salesOrderReort,
    },
    {
      engName: 'Order & Inv Report',
      urduName: 'آرڈر اور انوائس رپورٹ',
      icon: icons.orderReport,
    },
    {
      engName: 'Sales Profile',
      urduName: 'سیلز  پروفائل',
      icon: icons.salesProfile,
    },
    {
      engName: 'Contact Officers',
      urduName: 'افسران سے رابطہ',
      icon: icons.contactOfficer,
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

  return {
    states: {
      options,
    },
  };
};

export default useMoreOptionViewModel;
