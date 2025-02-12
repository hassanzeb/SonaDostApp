import {useNavigation} from '@react-navigation/native';

const useUrduTextViewModel = () => {
  const navigation = useNavigation();

  const goBack = () => {
    navigation.goBack();
  };

  return {
    functions: {
      goBack,
    },
  };
};
export default useUrduTextViewModel;
