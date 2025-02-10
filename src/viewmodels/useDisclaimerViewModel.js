import {useNavigation} from '@react-navigation/native';

const useDisclaimerViewModel = () => {
  const navigate = useNavigation();
  const onPresssIAgree = () => navigate.navigate('Home');

  return {
    functions: {
      onPresssIAgree,
    },
  };
};
export default useDisclaimerViewModel;
