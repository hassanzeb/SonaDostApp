import {useNavigation} from '@react-navigation/native';
import { useState } from 'react';

const useWelcomeViewModel = () => {
  const [deviceId, setDeviceId] = useState(null);
  const navigation = useNavigation();
  const onPressLogin = () => navigation.navigate('Disclaimer');
  return {
    functions: {
      onPressLogin,
    },
  };
};
export default useWelcomeViewModel;
