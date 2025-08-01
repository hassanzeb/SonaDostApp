import {CommonActions} from '@react-navigation/native';

const useDisclaimerViewModel = ({navigation}) => {
  const onPresssIAgree = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: 'Tabs'}],
      }),
    );
  };

  return {
    functions: {
      onPresssIAgree,
    },
  };
};
export default useDisclaimerViewModel;
