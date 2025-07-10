import {useNavigation} from '@react-navigation/native';
import {icons} from '../assets';
import {Linking} from 'react-native';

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
      mainParent: 'Tabs',
      stChild: 'FertilizerStack',
      ndChild: 'Ffc',
      icon: icons.ffcFertilizer,
    },
    {
      engName: 'Tax Exempt Cert',
      urduName: 'ٹیکس استثنیٰ کا سرٹیفکیٹد',
      icon: icons.tec,
      to: 'FFCTax',
    },
    {
      engName: 'Dealer Account Statement',
      urduName: 'ڈیلر کا حسابی بیان',
      icon: icons.dealerAccountStatement,
      to: 'DealerAccountStatement',
    },
    {
      engName: 'Authority Letters',
      urduName: 'اختیاری خطوط',
      icon: icons.authorityLetter,
      to: 'AuthorityLetters',
    },
    {
      engName: 'Annual Sales Certificate',
      urduName: 'سالانہ سیلز سرٹیفکیٹ',
      icon: icons.annualSalesCertificate,
      to: 'SalesCertificate',
    },
    {
      engName: 'Sales Analysis Report',
      urduName: 'سیلز کا تجزیہ',
      icon: icons.saleAnalysisReport,
      to: 'SalesAnalysis',
    },

    {
      engName: 'OFT Registration Guide',
      urduName: 'او ایف ٹی رجسٹریشن',
      icon: icons.oft,
      to: 'OftRegistration',
    },

    {
      engName: 'User Guide',
      urduName: 'یوزر  گائیڈ',
      url: 'https://ffcportal.ffc.com.pk:8881/opendocumentnew/zsda.jsp',
      icon: icons.userGuide,
    },
  ];

  const onPressMenu = (url, mainParent, stRoute, ndRoute, route) => {
    if (url) {
      Linking.openURL(url);
      return;
    }
    if (route) {
      navigation.navigate(route);
      return;
    }
    navigation.navigate(mainParent, {
      screen: stRoute,
      params: {screen: ndRoute},
    });
  };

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
