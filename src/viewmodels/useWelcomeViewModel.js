import {useNavigation} from '@react-navigation/native';

const useWelcomeViewModel = () => {
  const navigation = useNavigation();
  const onPressLogin = () => navigation.navigate('Disclaimer');
  return {
    functions: {
      onPressLogin,
    },
  };
};
export default useWelcomeViewModel;
