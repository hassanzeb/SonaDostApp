import {Linking} from 'react-native';

const useContactOfficerViewModel = () => {
  const data = [
    {
      title: 'Head of sale district',
      name: 'Sanaullah Khan',
      cell: '03003875386',
      email: 'hos_multan@ffc.com.pk',
    },
    {
      title: 'Agri Services Officer',
      name: 'Niaz Ahmed',
      cell: '03337202234',
      email: 'aso_multan@ffc.com.pk',
    },
  ];

  const onPressItem = (type, value) => {
    let url;
    if (type == 'call') {
      url = `tel:${value}`;
    }
    if (type == 'sms') {
      url = `sms:${value}`;
    }
    if (type == 'mail') {
      url = `mailto:${value}`;
    }
    Linking.openURL(url).catch(err => console.error('Error', err));
  };

  return {
    states: {
      data,
    },
    functions: {
      onPressItem,
    },
  };
};

export default useContactOfficerViewModel;
