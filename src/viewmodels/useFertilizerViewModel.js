import {images} from '../assets';

const useFertilizerViewModel = ({navigation}) => {
  const data = [
    {
      englishName: 'Sona Urea',
      urduName: 'سونا یوریا',
      productImage: images.sonaUrea,
      to: 'FfcSonaUrea',
    },
    {
      englishName: 'FFC DAP',
      urduName: 'ایف ایف سی ڈی اے پی',
      productImage: images.dap,
      to: 'FfcDap',
    },
    {
      englishName: 'FFC SOP',
      urduName: 'ایف ایف سی ایس او پی',
      productImage: images.ffcSop,
      to: 'FfcSop',
    },
    {
      englishName: 'FFC MOP',
      urduName: 'ایف ایف سی  ایم او پی',
      productImage: images.mop,
      to: 'FfcMop',
    },
    {
      englishName: 'Sona Zinc',
      urduName: 'سونا زنک',
      productImage: images.sonaZinc,
      to: 'FfcZinc',
    },
    {
      englishName: 'Sona Boron',
      urduName: 'سونا بورون',
      productImage: images.boran,
      to: 'FfcSonaBoron',
    },
  ];

  const onPressMenu = route => {
    navigation.navigate(route);
  };

  return {
    states: {
      data,
    },
    functions: {
      onPressMenu,
    },
  };
};

export default useFertilizerViewModel;
