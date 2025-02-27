import { useNavigation } from '@react-navigation/native';
import {icons} from '../assets';


const useOftRegistrationViewModel = ({navigation}) => {
  const data = [
    {icon: icons.hbl, to: 'OFTRegHBL'},
    {icon: icons.mcb, to: 'OFTRegMCB'},
  ];

    const onPressMenu = (route) => {
     
      if (route) {
        navigation.navigate(route);
        return;
      }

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

export default useOftRegistrationViewModel;
