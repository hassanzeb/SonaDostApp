import {useNavigation} from '@react-navigation/native';

const useDisclaimerViewModel = () => {
  const navigate = useNavigation();
  const onPresssIAgree = () => navigate.navigate('DrawerStack');

  return {
    functions: {
      onPresssIAgree,
    },
  };
};
export default useDisclaimerViewModel;
